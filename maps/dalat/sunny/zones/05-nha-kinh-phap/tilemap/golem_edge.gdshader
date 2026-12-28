shader_type canvas_item;

void fragment() {
	// Limit the matte to the silhouette. White highlights inside the sprite stay intact.
	vec2 dx = vec2(TEXTURE_PIXEL_SIZE.x, 0.0);
	vec2 dy = vec2(0.0, TEXTURE_PIXEL_SIZE.y);
	float core = texture(TEXTURE, UV - dx).a * texture(TEXTURE, UV + dx).a
		* texture(TEXTURE, UV - dy).a * texture(TEXTURE, UV + dy).a;
	COLOR.rgb = mix(vec3(0.13, 0.065, 0.15), COLOR.rgb, core);
	COLOR.a *= texture(TEXTURE, UV).a;
}
