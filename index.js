let originalFetch = window.fetch;

export default {
  onLoad: () => {
    console.log("ValidUserFix loaded");

    window.fetch = async (...args) => {
      const res = await originalFetch(...args);

      try {
        const url = args[0];
        if (typeof url === "string" && url.includes("/users/")) {
          const clone = res.clone();
          const data = await clone.json();
          if (data?.id && data?.username) {
            console.log("ValidUserFix fetched user:", data.username);
          }
        }
      } catch (e) {
        console.error(e);
      }

      return res;
    };
  },

  onUnload: () => {
    console.log("ValidUserFix unloaded");
    window.fetch = originalFetch;
  }
};
