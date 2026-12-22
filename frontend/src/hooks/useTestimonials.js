import { useEffect, useState } from "react";
import { publicApi } from "@/api/client";
import { TESTIMONIALS } from "@/data/content";

export default function useTestimonials() {
  const [state, setState] = useState({ loading: true, testimonials: [] });

  useEffect(() => {
    const controller = new AbortController();
    publicApi
      .listTestimonials({ signal: controller.signal })
      .then(({ items }) =>
        setState({
          loading: false,
          testimonials: items.length
            ? items.map((item) => ({
                name: item.name,
                role: item.role,
                rating: item.rating,
                avatar: item.avatarUrl,
                text: item.text,
              }))
            : TESTIMONIALS,
        }),
      )
      .catch((error) => {
        if (error.name !== "AbortError") setState({ loading: false, testimonials: TESTIMONIALS });
      });
    return () => controller.abort();
  }, []);

  return state;
}
