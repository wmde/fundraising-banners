<template>
	<div class="wmde-b-mini" role="region" tabindex="-1" aria-live="polite" aria-label="wmde-mini-banner-text">

		<div class="wmde-c-wrapper">

			<header class="wmde-c-cluster" role="none">
				<div>
					<a :href="useOfFundsUrl" @click.prevent="$emit( 'use-of-funds' )" target="_blank" class="wmde-b-nav-button">
						<InfoIconStraight/> {{ thankYouContent[ 'use-of-funds' ] }}
					</a>
				</div>
				<div>
					<button class="wmde-b-close-button wmde-b-nav-button" @click.prevent="$emit( 'close' )" data-large-icon>
						<span class="visually-hidden">{{ thankYouContent.close }}</span>
						<CloseIconMobile/>
					</button>
				</div>
			</header>

			<div class="wmde-c-flow">
				<div class="wmde-b-mini-content" id="wmde-mini-banner-text">
					<h2 class="wmde-b-animated-letters">
						<span
							v-for="( character, index ) in thankYouContent[ 'mini-thank-you' ].split( '' )"
							:key="index"
							:style="{ '--index': index + 1 }"
						>
							{{ character }}
						</span>
					</h2>
					<p>{{ thankYouContent[ 'mini-message' ] }}</p>
				</div>

				<ProgressBar :thank-you-content="thankYouContent"/>

				<div class="wmde-b-mini-cta">
					<button class="wmde-b-button" @click="$emit( 'read-more' )">
						{{ thankYouContent[ 'mini-button' ] }}
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import ProgressBar from './ProgressBar.vue';
import type { ThankYouContent } from '@src/domain/EditableContent/ThankYouContent';
import InfoIconStraight from '@src/components/Icons/InfoIconStraight.vue';
import CloseIconMobile from '@src/components/Icons/CloseIconMobile.vue';

interface Props {
	thankYouContent: ThankYouContent;
	useOfFundsUrl: string;
}

defineProps<Props>();
defineEmits( [ 'close', 'read-more', 'use-of-funds' ] );
</script>
