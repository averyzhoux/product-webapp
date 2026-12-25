import { bindings } from "cf/config";

export const name = "demo-website";

export const env = {
  WORLD: bindings.text("World"),
  DB: bindings.d1({
    id: "4c484ac2-222a-4564-bdde-fc01676ddbda",
    name: "db001",
  }),
  DBT: bindings.d1({
    id: "aeefee46-24de-452a-bd3d-7b4aa7c4fbc1",
    name: "db001-test",
  }),
};
