shader_type canvas_item;

uniform float haze : hint_range(0.0, 1.0) = 0.5;

void fragment() {
	float low = smoothstep(0.15, 0.85, UV.y);
	vec3 mist = mix(vec3(0.31, 0.56, 0.62), vec3(0.70, 0.84, 0.78), low);
	COLOR.rgb = mix(COLOR.rgb * vec3(0.70, 0.91, 0.96), mist, haze + low * 0.21);
}
