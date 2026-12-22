import DynamicCampaignTextDe from '@src/utils/DynamicContent/messages/DynamicCampaignText.de';
import CloseButtonTextDe from '@src/components/ButtonClose/messages/ButtonClose.de';
import type { TranslationMessages } from '@src/Translator';
import UpgradeToYearlyDe from '@src/components/DonationForm/Forms/messages/UpgradeToYearly.de';
import FooterDe from '@src/components/Footer/messages/Footer.de';
import MainDonationFormDe from '@src/components/DonationForm/Forms/messages/MainDonationForm.de';
import SoftCloseDe from '@src/components/SoftClose/messages/SoftClose.de';
import BannerConductor from '@src/components/BannerConductor/messages/BannerConductor.de';
import ContentCopier from '@src/components/ContentCopier/messages/ContentCopier.de';
import ProgressBar from '@src/components/ProgressBar2026/messages/ProgressBar.de';

const messages: TranslationMessages = {
	...DynamicCampaignTextDe,
	...CloseButtonTextDe,
	...FooterDe,
	...MainDonationFormDe,
	...UpgradeToYearlyDe,
	...SoftCloseDe,
	...BannerConductor,
	...ContentCopier,
	...ProgressBar,

	// custom messages here
	'payment-bank-transfer': 'Überweisung',
	'payment-sofort': 'Sofort',
	'upgrade-to-yearly-header': 'Bitte spenden Sie {{amount}} jährlich!',
	'upgrade-to-yearly-copy': '<p>Jedes Jahr sind wir auf Menschen wie Sie angewiesen. Jährliche Spenden helfen uns' +
		' besonders und ermöglichen langfristige Weiterentwicklungen.</p>' +
		'<p>Sie gehen kein Risiko ein: Jederzeit formlos zu sofort kündbar.</p>',
	'upgrade-to-yearly-no': 'Nein, ich spende einmalig {{amount}}',
	'upgrade-to-yearly-yes': 'Ja, ich spende {{amount}} jährlich',
	'campaign-day-only-n-days': 'Heute sind es nur noch {{days}} Tage bis zum Ende unserer Spendenkampagne.',
	'soft-close-prompt': 'Wikipedia später unterstützen?',
	'soft-close-button-already-donated': 'Habe schon gespendet',
	'mini-banner-already-donated-button': 'Habe schon gespendet',
	'amount-total': '',
	'form-error': 'Bitte Formular vervollständigen',
	'progress-today': 'Heute:',
	'progress-drama': 'Letztes Jahr bereits:',
	'progress-drama-short': 'Letztes Jahr:',
	'visitors-vs-donors-sentence-last-year': 'Über {{millionImpressionsPerDay}} Millionen Mal wird unser Spendenaufruf täglich angezeigt,' +
		' rund {{totalNumberOfDonors}} Menschen haben bisher gespendet – das sind {{fewerDonorsThanLastYear}} weniger als letztes Jahr.',
	'prefix-days-left': 'Noch',
};

export default messages;
