import { expect, test } from "bun:test";
import { stripBunAvxDiagnostic } from "./bun-diagnostic.ts";

const DIAGNOSTIC =
	"warn: CPU lacks AVX support, strange crashes may occur. Reinstall Bun or use *-baseline build:\n" +
	"  https://github.com/oven-sh/bun/releases/download/bun-v1.3.14/bun-darwin-x64-baseline.zip\n\n";

test("strips only Bun's exact Rosetta AVX startup diagnostic", () => {
	expect(stripBunAvxDiagnostic(DIAGNOSTIC)).toBe("");
	expect(stripBunAvxDiagnostic(`${DIAGNOSTIC}program stderr\n`)).toBe("program stderr\n");
	expect(stripBunAvxDiagnostic("warn: CPU lacks AVX support but text differs\n")).toBe(
		"warn: CPU lacks AVX support but text differs\n",
	);
});
