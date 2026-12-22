import DynamicCampaignTextEn from '@src/utils/DynamicContent/messages/DynamicCampaignText.en';
import CloseButtonTextEn from '@src/components/ButtonClose/messages/ButtonClose.en';
import type { TranslationMessages } from '@src/Translator';
import UpgradeToYearlyEn from '@src/components/DonationForm/Forms/messages/UpgradeToYearly.en';
import SoftCloseEn from '@src/components/SoftClose/messages/SoftClose.en';
import FooterEn from '@src/components/Footer/messages/Footer.en';
import MainDonationFormEn from '@src/components/DonationForm/Forms/messages/MainDonationForm.en';
import FallbackBanner from '@src/components/FallbackBanner/messages/FallbackBanner.en';
import ProgressBar from '@src/components/ProgressBar2026/messages/ProgressBar.en';
import BannerConductor from '@src/components/BannerConductor/messages/BannerConductor.en';
import ContentCopier from '@src/components/ContentCopier/messages/ContentCopier.en';
import DoubleProgressBarEn from '@src/components/ProgressBar/messages/DoubleProgressBar.en';

const messages: TranslationMessages = {
	...DynamicCampaignTextEn,
	...CloseButtonTextEn,
	...UpgradeToYearlyEn,
	...SoftCloseEn,
	...FooterEn,
	...MainDonationFormEn,
	...FallbackBanner,
	...ProgressBar,
	...BannerConductor,
	...ContentCopier,
	...DoubleProgressBarEn,
	'already-donated-link': 'I\'ve already donated',
	'upgrade-to-yearly-copy': '<p>Every year we are dependent on the support of people like you. Yearly donations ' +
		'help sustainably and enable long term development.</p>' +
		'<p>No risks attached, you can tell us to stop at any time.</p>',
	'upgrade-to-yearly-header': 'Please make it {{amount}} yearly!',
	'skip-link': 'Skip to Form',
	'form-label': 'Donation Form',
	'form-error': 'Please fix the errors below',
	'visitors-vs-donors-sentence': 'Our fundraising appeal is displayed over {{millionImpressionsPerDay}} million' +
		' times a day, currently only ca. {{totalNumberOfDonors}} people have donated.',
	'visitors-vs-donors-sentence-last-year': 'Our fundraising appeal is displayed over {{millionImpressionsPerDay}} million' +
		' times a day, currently only around {{totalNumberOfDonors}} people have donated – that\'s {{fewerDonorsThanLastYear}} fewer than last year.',
	'prefix-days-left': '',
};

export default messages;
