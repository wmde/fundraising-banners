import { mount, VueWrapper } from '@vue/test-utils';
import ProgressBar from '@src/components/ProgressBar2026/ProgressBar.vue';
import { describe, expect, it } from 'vitest';

describe( 'ProgressBar.vue', () => {

	const getWrapper = (): VueWrapper<any> => {
		return mount( ProgressBar, {
			props: {
				progressPercentage: 42,
				isVisible: false,
			},
			slots: {
				'left-text': 'left-text',
				'right-text': 'right-text',
				'fill-text': 'fill-text',
				'target-text': 'target-text',
			},
		} );
	};

	it( 'should add the donation progress percentage as a css variable', () => {
		const wrapper = getWrapper();

		expect( wrapper.attributes( 'style' ) ).toContain( '--progress-percentage: 42%' );
	} );

	it( 'fills the slots when not late progress', () => {
		const wrapper = getWrapper();

		expect( wrapper.find( '.wmde-b-progress__text > :first-child' ).text() ).toStrictEqual( 'left-text' );
		expect( wrapper.find( '.wmde-b-progress__text > :last-child' ).text() ).toStrictEqual( 'right-text' );
		expect( wrapper.find( '.wmde-b-progress__track' ).text() ).toStrictEqual( 'target-text' );
		expect( wrapper.find( '.wmde-b-progress__fill' ).text() ).toStrictEqual( 'fill-text' );
	} );

	it( 'fills the slots when is late progress', async () => {
		const wrapper = getWrapper();

		await wrapper.setProps( { isLateCampaign: true } );

		expect( wrapper.find( '.wmde-b-progress__text > :first-child' ).text() ).toStrictEqual( 'left-text' );
		expect( wrapper.find( '.wmde-b-progress__text > :last-child' ).text() ).toStrictEqual( 'right-text' );
		expect( wrapper.find( '.wmde-b-progress__fill > div > span:first-child' ).text() ).toStrictEqual( 'fill-text' );
		expect( wrapper.find( '.wmde-b-progress__fill > div > span:last-child' ).text() ).toStrictEqual( 'target-text' );
	} );

} );
