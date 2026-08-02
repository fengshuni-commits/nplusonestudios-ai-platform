import { mergeConfig } from "vitest/config";
import baseConfig from "./vitest.config";
import { integrationTests } from "./vitest.test-groups";

// These suites intentionally exercise a real database or paid/live external
// services. Keep them out of the deterministic unit-test gate.
export default mergeConfig(baseConfig, {
  test: {
    exclude: integrationTests,
  },
});
