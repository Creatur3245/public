import { logger } from 'firebase-functions';
import { onRequest } from 'firebase-functions/v2/https';
import { FirestoreAdmin } from '../../../../../shared/src/firebase/admin/FirestoreAdmin';
import { StripeEventHandler } from '../../../../../shared/src/stripe/StripeEventHandler';
import { STRIPE_API_READ_KEY, STRIPE_WEBHOOK_SECRET } from '../../../config';

/**
 * Stripe webhook to ingest charge events into firestore.
 * Adds the relevant information to the user's contributions subcollection.
 * To test this in local development, you can use the Stripe CLI:
 * stripe listen --forward-to http://127.0.0.1:5001/demo-social-income-local/europe-west6/stripeChargeHook
 */
export default onRequest(async (request, response) => {
	if (request.method !== 'POST') {
		response.set('Allow', 'POST').status(405).send('Method Not Allowed');
		return;
	}
	const signature = request.headers['stripe-signature'];
	if (typeof signature !== 'string' || signature.trim().length === 0) {
		response.status(400).send('Missing Stripe webhook signature.');
		return;
	}

	const firestoreAdmin = new FirestoreAdmin();
	const stripeEventHandler = new StripeEventHandler(STRIPE_API_READ_KEY, firestoreAdmin);
	let event: ReturnType<typeof stripeEventHandler.constructWebhookEvent>;
	try {
		event = stripeEventHandler.constructWebhookEvent(request.rawBody, signature, STRIPE_WEBHOOK_SECRET);
	} catch (error) {
		logger.warn('Rejected Stripe webhook with invalid signature or payload.', error);
		response.status(400).send('Invalid Stripe webhook signature or payload.');
		return;
	}

	try {
		switch (event.type) {
			case 'charge.succeeded':
			// The charge.succeeded events do sometimes not contain the balance_transaction, so we need to listen to charge.updated event
			// to get the final balance_transaction and update the contribution document with the final amount.
			case 'charge.updated':
			case 'charge.failed': {
				await stripeEventHandler.handleChargeEvent(event.data.object);
				logger.info(`Charge event ${event.type} handled for charge ${event.data.object.id}.`);
				break;
			}
			default: {
				logger.info(`Unhandled event type ${event.type}`);
			}
		}
		response.status(200).send();
	} catch (error) {
		logger.error(error);
		response.status(500).send('Webhook processing failed. Check the logs.');
	}
});
