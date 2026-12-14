<template>
	<span v-if="$slots.default" class="wmde-b-animated-text" :class="{ 'wmde-b-animated-text--visible' : isVisible }">
		<span><slot/></span>
	</span>
</template>

<script setup lang="ts">
interface Props {
	isVisible?: boolean;
}

defineProps<Props>();
</script>
