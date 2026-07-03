export default function registerGlobalComponents(app) {
  const components = importAll(require.context("@/components", true, /\.vue$/));

  components.forEach(({ name, component }) => {
    app.component(name, component);
  });
}

function importAll(r) {
  return r.keys().map((fileName) => {
    const componentConfig = r(fileName);
    const component = componentConfig.default;
    const name = fileName
      .split("/")
      .pop()
      .replace(/\.\w+$/, "");
    return { name, component };
  });
}
