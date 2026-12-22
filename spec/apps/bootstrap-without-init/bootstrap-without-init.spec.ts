import * as singleSpa from "single-spa";
import * as app from "./bootstrap-without-init.app";

describe(`bootstrap-without-init`, () => {
  it(`calls the bootstrap lifecycle when the application doesn't export init`, async () => {
    singleSpa.registerApplication({
      name: "bootstrap-without-init",
      app,
      activeWhen: ["/"],
    });

    singleSpa.start();

    await singleSpa.triggerAppChange();

    expect(app.calls).toEqual(["bootstrap", "mount"]);
  });
});
