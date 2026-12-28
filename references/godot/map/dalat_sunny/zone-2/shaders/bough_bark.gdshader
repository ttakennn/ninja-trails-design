shader_type canvas_item;

uniform vec3 bark_shift = vec3(0.0);

void fragment() {
	vec3 color = COLOR.rgb;
	// The cap grass has a strong green-to-blue difference, while the exposed bark is redder.
	float bark = smoothstep(0.035, 0.135, (color.r - color.g) - (color.g - color.b) * 0.65);
	float toward_trunk = smoothstep(0.06, 0.88, UV.y);
	COLOR.rgb = clamp(color + bark_shift * bark * mix(0.65, 1.0, toward_trunk), vec3(0.0), vec3(1.0));
}
