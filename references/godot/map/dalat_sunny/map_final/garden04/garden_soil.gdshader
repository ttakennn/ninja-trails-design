shader_type canvas_item;

uniform sampler2D soil_texture : source_color, filter_linear, repeat_enable;
varying vec2 terrain_position;

void vertex() {
	terrain_position = (MODEL_MATRIX * vec4(VERTEX, 0.0, 1.0)).xy;
}

float bank_mask(vec2 p, vec2 start, vec2 end) {
	vec2 edge = min(p - start, end - p);
	return smoothstep(0.0, 48.0, min(edge.x, edge.y));
}

void fragment() {
	// Recover painted detail when the panorama is enlarged to the route's width.
	vec4 base = texture(TEXTURE, UV);
	vec2 offset = TEXTURE_PIXEL_SIZE * 1.15;
	vec3 nearby = (texture(TEXTURE, UV + offset).rgb + texture(TEXTURE, UV - offset).rgb
		+ texture(TEXTURE, UV + vec2(offset.x, -offset.y)).rgb
		+ texture(TEXTURE, UV + vec2(-offset.x, offset.y)).rgb) * 0.25;
	vec3 detail = clamp(base.rgb - nearby, vec3(-0.075), vec3(0.075));
	vec3 painted = base.rgb + detail * smoothstep(0.30, 0.52, UV.y);
	// The upper banks share the panorama with the door, timber shelf and conservatory.
	vec2 p = terrain_position;
	float west = bank_mask(p, vec2(755,105), vec2(2200,680));
	west *= smoothstep(230.0, 330.0, distance(p, vec2(1790,655)));
	float arch = max(bank_mask(p, vec2(2740,18), vec2(3140,595)),
		bank_mask(p, vec2(2500,310), vec2(2900,758)));
	float east = max(bank_mask(p, vec2(4090,305), vec2(5570,702)),
		bank_mask(p, vec2(5610,185), vec2(6440,580)));
	float bank = max(west, max(arch, east));
	if (bank > 0.0) {
		float earth = smoothstep(0.14, 0.24, base.r - base.g) * smoothstep(0.035, 0.11, base.g - base.b);
		vec3 soil = texture(soil_texture, p / vec2(textureSize(soil_texture, 0))).rgb;
		painted = mix(painted, soil, earth * bank * 0.82);
	}
	COLOR = vec4(painted, base.a);
}
