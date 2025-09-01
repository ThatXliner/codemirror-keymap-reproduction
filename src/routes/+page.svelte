<script lang="ts">
    import { EditorView } from "codemirror";
    import { EditorState } from "@codemirror/state";
    import { onMount } from "svelte";
    import { getExtensions } from "./extensions";

    let element = $state<HTMLDivElement>();
    onMount(() => {
        const state = EditorState.create({
            doc: "Hello World",
            extensions: [getExtensions()],
        });
        new EditorView({
            state,
            parent: element,
        });
    });
</script>

<div class="bg-base-200" bind:this={element}></div>
