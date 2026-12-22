<template>
	<dialog class="wmde-b-modal" ref="modal" closedby="any" @cancel="$emit( 'close' )" aria-labelledby="wmde-banner-model-blurb">
		<div class="wmde-b-modal__heading">
			<button class="wmde-b-close-button wmde-b-nav-button" @click.prevent="$emit( 'close' )" data-large-icon>
				<span class="visually-hidden">{{ thankYouContent.close }}</span>
				<CloseIconMobile/>
			</button>
		</div>
		<div class="wmde-b-modal__scroll">
			<div class="wmde-b-modal__content wmde-c-flow">
				<div class="wmde-b-icon-text">
					<div class="wmde-b-icon-text__icon">
						<HeartIcon/>
					</div>
					<div class="wmde-b-icon-text__text wmde-c-flow wmde-b-prose" id="wmde-banner-model-blurb">
						<h2>{{ thankYouContent[ 'main-message-title' ] }}</h2>
						<div v-html="thankYouContent[ 'main-message-content' ]" class="wmde-c-flow"></div>
						<a
							class="wmde-b-button"
							:href="membershipUrl"
							fill-width
							@click.prevent="$emit( 'submit' )">
							{{ buttonText }}
						</a>
					</div>
				</div>
			</div>
		</div>
	</dialog>
</template>

<script setup lang="ts">

import { ref, watch } from 'vue';
import HeartIcon from './Icons/HeartIcon.vue';
import type { ThankYouContent } from '@src/domain/EditableContent/ThankYouContent';
import CloseIconMobile from '@src/components/Icons/CloseIconMobile.vue';

interface Props {
	visible: boolean;
	thankYouContent: ThankYouContent;
	membershipUrl: string;
	buttonText: string;
}

const props = defineProps<Props>();
defineEmits( [ 'close', 'submit' ] );

const modal = ref<HTMLDialogElement>();

watch( () => props.visible, ( newVisible: boolean ) => {
	if ( newVisible ) {
		modal.value.showModal();
		modal.value.focus();
	} else {
		modal.value.close();
	}
} );

</script>
