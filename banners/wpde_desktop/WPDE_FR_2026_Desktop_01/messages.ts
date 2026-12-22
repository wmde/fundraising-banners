import DynamicCampaignTextDe from '@src/utils/DynamicContent/messages/DynamicCampaignText.de';
import CloseButtonTextDe from '@src/components/ButtonClose/messages/ButtonClose.de';
import type { TranslationMessages } from '@src/Translator';
import UpgradeToYearlyDe from '@src/components/DonationForm/Forms/messages/UpgradeToYearly.de';
import FooterDe from '@src/components/Footer/messages/Footer.de';
import MainDonationFormDe from '@src/components/DonationForm/Forms/messages/MainDonationForm.de';
import ProgressBar from '@src/components/ProgressBar2026/messages/ProgressBar.de';
import BannerConductor from '@src/components/BannerConductor/messages/BannerConductor.de';
import ContentCopier from '@src/components/ContentCopier/messages/ContentCopier.de';
import DoubleProgressBar from '@src/components/ProgressBar/messages/DoubleProgressBar.de';

const messages: TranslationMessages = {
	...DynamicCampaignTextDe,
	...CloseButtonTextDe,
	...UpgradeToYearlyDe,
	...FooterDe,
	...MainDonationFormDe,
	...ProgressBar,
	...BannerConductor,
	...ContentCopier,
	...DoubleProgressBar,
	'already-donated-link': 'Habe schon gespendet',
	'upgrade-to-yearly-copy': '<p>Jedes Jahr sind wir auf Menschen wie Sie angewiesen. Jährliche Spenden helfen uns' +
		' besonders und ermöglichen langfristige Weiterentwicklungen.</p>' +
		'<p>Sie gehen kein Risiko ein: Jederzeit formlos zu sofort kündbar.</p>',
	'upgrade-to-yearly-header': 'Bitte spenden Sie {{amount}} jährlich!',
	'skip-link': 'Weiter zum Formular',
	'form-label': 'Spenden Formular',
	'form-error': 'Bitte Formular vervollständigen',
	'visitors-vs-donors-sentence-last-year': 'Über {{millionImpressionsPerDay}} Millionen Mal wird unser Spendenaufruf täglich angezeigt,' +
		' rund {{totalNumberOfDonors}} Menschen haben bisher gespendet – das sind {{fewerDonorsThanLastYear}} weniger als letztes Jahr.',
	'prefix-days-left': 'Noch',
};
export default messages;
