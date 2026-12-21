<template>
	<dialog class="wmde-b-modal" ref="modal" closedby="any" @cancel="$emit( 'close' )">
		<div class="wmde-b-modal__heading" tabindex="-1" aria-labelledby="wmde-banner-model-blurb" ref="focusable">
			<CloseButton
				:thank-you-content="thankYouContent"
				@click="$emit( 'close' )"
			/>
		</div>
		<div class="wmde-b-modal__scroll">
			<div class="wmde-b-modal__content wmde-c-flow">
				<div class="wmde-b-icon-text">
					<div class="wmde-b-icon-text__icon">
						<HeartIcon/>
					</div>
					<div class="wmde-b-icon-text__text wmde-c-flow wmde-b-prose" id="wmde-banner-model-blurb">
						<div class="wmde-c-flow wmde-b-prose__title">
							<h2>{{ thankYouContent[ 'main-message-title' ] }}</h2>
							<p>{{ thankYouContent[ 'main-message-content' ] }}</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aperiam architecto commodi dignissimos error hic maiores nam, numquam, qui quidem quo repellat repellendus repudiandae totam veritatis, voluptate voluptatibus. Est.</p>
						</div>
					</div>
				</div>
				<hr>
				<div class="wmde-b-icon-text">
					<div class="wmde-b-icon-text__icon">
						<MembersIcon/>
					</div>
					<div class="wmde-b-icon-text__text wmde-c-flow wmde-b-prose">
						<div class="wmde-c-flow wmde-b-prose__title">
							<h2>{{ thankYouContent[ 'help-title' ] }}</h2>
							<p>{{ thankYouContent[ 'help-subtitle' ] }}</p>
						</div>

						<div class="wmde-b-cta wmde-c-flow">
							<div>
								<a
									class="wmde-b-button"
									:href="membershipWithAmountUrl"
									fill-width
									@click.prevent="$emit( 'membershipWithAmount' )">
									{{ thankYouContent[ 'cta-donate-5' ] }}
								</a>
							</div>
							<div>
								<a
									class="wmde-b-button"
									:href="membershipWithoutAmountUrl"
									data-secondary
									fill-width
									@click.prevent="$emit( 'membershipWithoutAmount' )">
									{{ thankYouContent[ 'cta-donate-other' ] }}
								</a>
							</div>
						</div>

						<ul class="wmde-b-checkmark-list">
							<li v-for="( reason, index ) in thankYouContent[ 'reasons' ]" :key="index"><TickIcon/>{{ reason }}</li>
						</ul>

						<footer class="wmde-c-cluster">
							<slot name="subscribe"/>
						</footer>
					</div>
				</div>
			</div>
		</div>
	</dialog>
</template>

<script setup lang="ts">

import { ref, watch } from 'vue';
import CloseButton from './CloseButton.vue';
import HeartIcon from './Icons/HeartIcon.vue';
import MembersIcon from './Icons/MembersIcon.vue';
import TickIcon from './Icons/TickIcon.vue';
import type { ThankYouContent } from '@src/domain/EditableContent/ThankYouContent';

interface Props {
	visible: boolean;
	thankYouContent: ThankYouContent;
	membershipWithAmountUrl: string;
	membershipWithoutAmountUrl: string;
}

const props = defineProps<Props>();
defineEmits( [ 'close', 'membershipWithAmount', 'membershipWithoutAmount' ] );

const modal = ref<HTMLDialogElement>();
const focusable = ref<HTMLDialogElement>();

watch( () => props.visible, ( newVisible: boolean ) => {
	if ( newVisible ) {
		modal.value.showModal();
		focusable.value.focus();
	} else {
		modal.value.close();
	}
} );

</script>
