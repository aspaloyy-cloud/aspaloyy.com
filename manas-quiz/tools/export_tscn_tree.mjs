#!/usr/bin/env node
// Converts Godot text scenes to a JSON node tree, preserving raw and parsed Inspector values.
import fs from 'node:fs';
import path from 'node:path';

const [, , sourceArg, outputArg] = process.argv;
if (!sourceArg || !outputArg) throw new Error('Usage: node export_tscn_tree.mjs <scene.tscn> <out.json>');

function splitTopLevel(source) {
  const parts=[];let start=0,depth=0,quoted=false,escaped=false;
  for(let i=0;i<source.length;i++){
    const c=source[i];
    if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false;continue}
    if(c==='"')quoted=true;else if('([{'.includes(c))depth++;else if(')]}'.includes(c))depth--;else if(c===','&&depth===0){parts.push(source.slice(start,i).trim());start=i+1}
  }
  const tail=source.slice(start).trim();if(tail)parts.push(tail);return parts;
}
function parseValue(input){
  const value=input.trim().replace(/,$/,'').trim();if(!value)return value;
  if(value.startsWith('"')&&value.endsWith('"')){try{return JSON.parse(value)}catch{return value.slice(1,-1)}}
  if(value.startsWith('&"')&&value.endsWith('"'))return value.slice(2,-1);
  for(const kind of ['ExtResource','SubResource','NodePath']){const m=value.match(new RegExp('^'+kind+'\\("((?:[^"\\\\]|\\\\.)*)"\\)$'));if(m)return {$type:kind,value:JSON.parse('"'+m[1]+'"')}}
  for(const kind of ['Vector2','Vector2i','Color','PackedFloat32Array','PackedInt32Array','PackedStringArray']){
    const m=value.match(new RegExp('^'+kind+'\\((.*)\\)$','s'));if(!m)continue;const values=splitTopLevel(m[1]).map(parseValue);
    if(kind==='Vector2'||kind==='Vector2i')return {$type:kind,x:values[0],y:values[1]};
    if(kind==='Color')return {$type:kind,r:values[0],g:values[1],b:values[2],a:values[3]??1};
    return {$type:kind,values};
  }
  if(value.startsWith('[')&&value.endsWith(']'))return splitTopLevel(value.slice(1,-1)).map(parseValue);
  if(value==='true'||value==='false')return value==='true';
  if(/^[+-]?\d+$/.test(value))return Number.parseInt(value,10);
  if(/^[+-]?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(value))return Number.parseFloat(value);
  return value;
}
function isBalanced(value){let depth=0,quoted=false,escaped=false;for(const c of value){if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false}else if(c==='"')quoted=true;else if('([{'.includes(c))depth++;else if(')]}'.includes(c))depth--}return depth<=0&&!quoted}
function parseSections(source){const headers=[...source.matchAll(/^\[([^\]\r\n]+)\]\s*$/gm)],sections=[];for(let i=0;i<headers.length;i++)sections.push({header:headers[i][1],body:source.slice(headers[i].index+headers[i][0].length,headers[i+1]?.index??source.length).trim()});return sections}
function parseProps(body){const props={},raw={};const lines=body.split(/\r?\n/);for(let i=0;i<lines.length;){const m=lines[i].match(/^\s*([^=]+?)\s*=\s*(.*)$/);if(!m){i++;continue}const key=m[1].trim();let value=m[2].trim();i++;while(!isBalanced(value)&&i<lines.length)value+='\n'+lines[i++].trim();raw[key]=value;props[key]=parseValue(value)}return {props,raw}}
function parseHeader(header){const kind=header.match(/^\w+/)?.[0]??header;const attributes={};for(const [,key,value] of header.slice(kind.length).matchAll(/([A-Za-z_][\w-]*)=("(?:[^"\\]|\\.)*"|\S+)/g))attributes[key]=parseValue(value);return {kind,attributes}}
function parseKeys(raw){const keys={};for(const key of ['times','transitions','values','update']){const re=new RegExp('"'+key+'"\\s*:\\s*(.*?)(?:,\\s*(?="(?:times|transitions|values|update)"\\s*:)|\\s*}$)','s');const m=raw.match(re);if(m)keys[key]=parseValue(m[1].trim().replace(/,$/,''))}return keys}
function buildSceneModel(file){
  const sections=parseSections(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
  const model={source:path.basename(file),header:{},resource:null,external_resources:[],sub_resources:[],nodes:[],connections:[]};
  for(const section of sections){const {kind,attributes}=parseHeader(section.header);const {props,raw}=parseProps(section.body);
    if(kind==='gd_scene')model.header=attributes;
    else if(kind==='resource')model.resource={...attributes,properties:props,raw_properties:raw};
    else if(kind==='ext_resource')model.external_resources.push({...attributes,raw_properties:raw});
    else if(kind==='sub_resource'){
      const resource={type:attributes.type,id:attributes.id,properties:props,raw_properties:raw};
      if(resource.type==='Animation'){const tracks=new Map();for(const [name,value] of Object.entries(raw)){const m=name.match(/^tracks\/(\d+)\/(path|type|enabled|interp|imported|loop_wrap|keys)$/);if(!m)continue;const [,index,field]=m;const track=tracks.get(index)??{index:Number(index)};track[field]=field==='keys'?parseKeys(value):props[name];tracks.set(index,track)}resource.tracks=[...tracks.values()].sort((a,b)=>a.index-b.index)}
      model.sub_resources.push(resource);
    }else if(kind==='node')model.nodes.push({...attributes,properties:props,raw_properties:raw,children:[]});
    else if(kind==='connection')model.connections.push(attributes);
    else if(kind==='editable')(model.editable_paths??=[]).push(attributes);
  }
  // In a text scene, the node without `parent` is the actual scene root.
  // Nodes with parent="." are its children. Keeping that root matters: Godot
  // scenes such as SplashScreen have a Control root and a same-named
  // CanvasLayer child, while MainMenu's full UI is under its Control root.
  model.root=model.nodes.find(node=>node.parent===undefined)??null;
  if(model.root){
    model.root.path='';
    const byPath=new Map([['.',model.root],['',model.root]]);
    for(const node of model.nodes){if(node===model.root)continue;node.path=node.parent==='.'?node.name:`${node.parent}/${node.name}`;byPath.set(node.path,node)}
    for(const node of model.nodes){if(node===model.root)continue;const parent=byPath.get(node.parent);if(parent)parent.children.push(node)}
  }
  model.animation_libraries={};for(const item of model.sub_resources)if(item.type==='AnimationLibrary'){model.animation_libraries[item.id]={};for(const [,name,id] of item.raw_properties._data?.matchAll(/&"([^"]+)"\s*:\s*SubResource\("([^"]+)"\)/g)??[])model.animation_libraries[item.id][name]=id}
  return model;
}
const output=path.resolve(outputArg);fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(buildSceneModel(path.resolve(sourceArg)),null,2)+'\n');
