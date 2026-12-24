// The Intel macOS verification leg intentionally runs its Bun harness through
// Rosetta. Bun prints this startup diagnostic there even when the baseline
// asset is selected. Strip only that harness-owned prefix when a test asserts
// that the verification program itself produced no stderr.
const BUN_AVX_DIAGNOSTIC = /^warn: CPU lacks AVX support, strange crashes may occur\. Reinstall Bun or use \*-baseline build:\n {2}https:\/\/github\.com\/oven-sh\/bun\/releases\/download\/bun-v[^\n/]+\/bun-darwin-x64-baseline\.zip\n\n?/;

export function stripBunAvxDiagnostic(stderr: string): string {
	return stderr.replace(BUN_AVX_DIAGNOSTIC, "");
}
