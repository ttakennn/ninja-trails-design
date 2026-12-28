shader_type canvas_item;

uniform sampler2D soil_texture : source_color, filter_linear, repeat_enable;
uniform sampler2D grass_atlas : source_color, filter_linear, repeat_disable;
uniform bool ground_overlay = true;

varying vec2 terrain_position;
varying vec4 terrain_color;

void vertex() {
	terrain_position = (MODEL_MATRIX * vec4(VERTEX, 0.0, 1.0)).xy;
	terrain_color = COLOR;
}

void fragment() {
	vec4 painted = texture(TEXTURE, UV);
	vec3 soil = texture(soil_texture, terrain_position / vec2(textureSize(soil_texture, 0))).rgb;
	float red_green = painted.r - painted.g;
	float green_blue = painted.g - painted.b;
	// Keep the outlines, vegetation, gray stone and water painted into the artwork.
	float earth = smoothstep(0.15, 0.24, red_green) * smoothstep(0.025, 0.11, green_blue);
	if (ground_overlay) {
		float grass_depth = terrain_color.a;
		vec2 grass_pixel = vec2(170.0 + mod(terrain_position.x, 80.0), 2.0 + grass_depth * 26.0);
		vec4 grass = texture(grass_atlas, grass_pixel / vec2(textureSize(grass_atlas, 0)));
		float turf = (1.0 - smoothstep(0.12, 0.185, red_green)) * smoothstep(0.16, 0.26, green_blue);
		turf *= grass.a * (1.0 - smoothstep(0.72, 1.0, grass_depth));
		vec3 material_color = mix(soil, grass.rgb, turf / max(earth + turf, 0.001));
		COLOR = vec4(material_color, painted.a * terrain_color.r * max(earth * 0.92, turf * 0.88));
	} else {
		COLOR = vec4(mix(painted.rgb, soil, earth * 0.82), painted.a) * terrain_color;
	}
}
