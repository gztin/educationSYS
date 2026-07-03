import { provide, inject } from "vue";

/**
 * provide, inject context
 * @param {string|string[]} providerComponentName the names of components providing the context
 * @param {string|null} contextName the description for injection key symbol
 * @returns
 */
export function createContext(providerComponentName, contextName) {
  const symbolDescription =
    typeof providerComponentName === "string" && !contextName
      ? `${providerComponentName}Context`
      : contextName;

  const injectionKey = Symbol(symbolDescription);

  /**
   *
   * @param {*} fallback the fallback value to return if the injection fails
   */
  const injectContext = (fallback) => {
    const context = inject(injectionKey, fallback);

    if (context) return context;

    if (context === null) return context;

    throw new Error(`Injection \`${injectionKey.toString()}\` not found.
			Component must be used within ${
        Array.isArray(providerComponentName)
          ? `one of the following components: ${providerComponentName.join(
              ", "
            )}`
          : `\`${providerComponentName}\``
      }
		`);
  };

  const provideContext = (contextValue) => {
    provide(injectionKey, contextValue);
    return contextValue;
  };

  return [injectContext, provideContext];
}
