import { mergeConfig } from "vitest/config";
import baseConfig from "./vitest.config";
import { integrationTests } from "./vitest.test-groups";

export default mergeConfig(baseConfig, {
  test: {
    include: integrationTests,
  },
});
