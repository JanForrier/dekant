type AdmissionType = 'pwyc' | 'fixed' | 'free';

export function formatAdmission(
	admissionType: AdmissionType,
	price?: string,
): string {
	switch (admissionType) {
		case 'pwyc':
			return 'Pay what you can';
		case 'free':
			return 'Gratis';
		case 'fixed':
			return price?.trim() ? price.trim() : 'Tickets';
	}
}
