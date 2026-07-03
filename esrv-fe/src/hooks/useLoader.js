import { createComponent } from "@/utils/helperUtils";
import Loader from "@/components/Loader.vue";

export function useLoader(globalProps = {}, globalSlots = {}) {
  return {
    show(props = globalProps, slots = globalSlots) {
      const forceProps = {
        programmatic: true,
        lockScroll: true,
        isFullPage: false,
        modelValue: true,
      };

      const propsData = { ...globalProps, ...props, ...forceProps };
      let container = propsData?.container;

      if (!container) {
        container = document.body;
        propsData.isFullPage = true;
      }

      const mergedSlots = { ...globalSlots, ...slots };
      const instance = createComponent(
        Loader,
        propsData,
        container,
        mergedSlots
      );

      return {
        hide: instance.exposed.hide,
      };
    },
  };
}
