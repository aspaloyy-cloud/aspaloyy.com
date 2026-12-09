extends ScrollContainer

@export var step: float = 140.0
@export var smooth_speed: float = 14.0

var _pos: float
var _target: float

func _ready() -> void:
	_pos = scroll_vertical
	_target = _pos

func _gui_input(event: InputEvent) -> void:
	if event is InputEventMouseButton and event.pressed:
		var dir := 0
		if event.button_index == MOUSE_BUTTON_WHEEL_UP:
			dir = -1
		elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			dir = 1
		if dir != 0:
			if absf(scroll_vertical - _pos) > 1.0:
				_pos = scroll_vertical
				_target = _pos
			var bar := get_v_scroll_bar()
			_target = clampf(_target + dir * step * event.factor, 0.0, bar.max_value - bar.page)
			accept_event()

func _process(delta: float) -> void:
	if absf(scroll_vertical - _pos) > 1.0:
		_pos = scroll_vertical
		_target = _pos
		return
	if is_equal_approx(_pos, _target):
		return
	_pos = lerpf(_pos, _target, 1.0 - exp(-smooth_speed * delta))
	if absf(_pos - _target) < 0.5:
		_pos = _target
	scroll_vertical = roundi(_pos)
