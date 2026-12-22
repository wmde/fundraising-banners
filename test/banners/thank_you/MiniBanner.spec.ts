import { describe, expect, it } from 'vitest';
import type { VueWrapper } from '@vue/test-utils';
import { mount } from '@vue/test-utils';
import MiniBanner from '@banners/thank_you/components/MiniBanner.vue';
import thankYouContent from '@test/fixtures/ThankYouContent';

describe( 'MiniBanner.vue', () => {
	const getWrapper = (): VueWrapper<any> => {
		return mount( MiniBanner, {
			props: {
				thankYouContent,
				useOfFundsUrl: 'use-of-funds'
			},
			global: {
				mocks: {
					$translate: ( key: string ): string => key
				}
			}
		} );
	};

	it( 'Emits events', async () => {
		const wrapper = getWrapper();

		await wrapper.find( '.wmde-b-close-button' ).trigger( 'click' );
		await wrapper.find( '.wmde-b-mini-cta button' ).trigger( 'click' );
		await wrapper.find( 'header a' ).trigger( 'click' );

		expect( wrapper.emitted( 'close' ).length ).toStrictEqual( 1 );
		expect( wrapper.emitted( 'read-more' ).length ).toStrictEqual( 1 );
		expect( wrapper.emitted( 'use-of-funds' ).length ).toStrictEqual( 1 );
	} );
} );
