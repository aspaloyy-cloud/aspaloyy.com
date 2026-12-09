extends Panel

signal tab_changed(index: int)

@export var tabs_container: HBoxContainer
@export var indicator: ColorRect
@export var indicator_margin: float = 0.0
@export var anim_time: float = 0.25
@export var start_index: int = 0

var _tabs: Array[BaseButton] = []
var _active: BaseButton
var _tween: Tween


func _ready() -> void:
	if tabs_container == null:
		tabs_container = $HBoxContainer
	if indicator == null:
		indicator = $IndicatorLine

	tabs_container.sort_children.connect(_on_layout_changed)

	_collect_tabs()
	if not _tabs.is_empty():
		_active = _tabs[clampi(start_index, 0, _tabs.size() - 1)]
	_on_layout_changed()


func select_tab(index: int, animate: bool = true) -> void:
	_collect_tabs()
	if index < 0 or index >= _tabs.size():
		return
	_set_active(_tabs[index], animate)


func get_current_index() -> int:
	return _tabs.find(_active)



func _collect_tabs() -> void:
	_tabs.clear()
	for child in tabs_container.get_children():
		if child is BaseButton and child.visible:
			_tabs.append(child)
			var callback := _on_tab_pressed.bind(child)
			if not child.pressed.is_connected(callback):
				child.pressed.connect(callback)


func _on_tab_pressed(btn: BaseButton) -> void:
	_set_active(btn, true)


func _set_active(btn: BaseButton, animate: bool) -> void:
	if btn == _active:
		return
	_active = btn
	_place_indicator(btn, animate)
	tab_changed.emit(_tabs.find(btn))


func _on_layout_changed() -> void:
	_collect_tabs()
	if _tabs.is_empty():
		indicator.hide()
		return
	indicator.show()

	if _active == null or not _tabs.has(_active):
		_active = _tabs[0]
	_place_indicator(_active, false)


func _place_indicator(target: BaseButton, animate: bool) -> void:
	if _tween and _tween.is_running():
		_tween.kill()

	var target_x: float = target.global_position.x - global_position.x + indicator_margin
	var target_w: float = maxf(4.0, target.size.x - indicator_margin * 2.0)

	if animate:
		_tween = create_tween().set_parallel(true)
		_tween.set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		_tween.tween_property(indicator, "position:x", target_x, anim_time)
		_tween.tween_property(indicator, "size:x", target_w, anim_time)
	else:
		indicator.position.x = target_x
		indicator.size.x = target_w
