import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import posts from "../utils/posts";

// Counts one visit per page view. The stats are at https://christianwaniaye.goatcounter.com
export default function Analytics() {
    const { pathname } = useLocation();

    useEffect(() => {
        const post = posts.find((item) => pathname === `/blog/${item.slug}`);
        const visit = { path: pathname, title: post ? post.title : pathname };

        // Only the first page view came from another site
        if (window.visitCounted) visit.referrer = "";
        window.visitCounted = true;

        if (window.goatcounter?.count) {
            window.goatcounter.count(visit);
            return;
        }

        const script = document.querySelector("script[data-goatcounter]");
        script?.addEventListener("load", () => window.goatcounter.count(visit), { once: true });
    }, [pathname]);

    return null;
}
