import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import TreeNode from "../../components/TreeNode.vue";

describe("TreeNode", () => {
    it("render dan toggle", async () => {
        const wrapper = mount(TreeNode, {
            props: {
                node: {
                    id: 1, name: "root", parentId: null, path: "/", depth: 0, children: [
                        { id: 2, name: "Child", parentId: 1, path: "/Child", depth: 1, children: [] }
                    ]
                }
            }
        });
        expect(wrapper.text()).toContain("root");
        expect(wrapper.find(".children").isVisible()).toBe(false);
        await wrapper.find(".row").trigger("click");
        expect(wrapper.find(".children").isVisible()).toBe(true);
    });
});
