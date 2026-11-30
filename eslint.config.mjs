import { defineConfig } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([{
    extends: [...next],
    rules: {
        // Cartoon art is hand-optimized SVG; next/image adds nothing for it.
        "@next/next/no-img-element": "off",
    },
}, {
    ignores: [".next/**", "node_modules/**", "scripts/**"],
}]);
