import React from 'react';
import { Button } from '../components/Button';
import { CreditCard, Lock } from 'lucide-react';
import logoImage from 'figma:asset/72e975b81e0e6ea0894807b6742e5056f7e8f931.png';
import { RegistrationStepper } from '../components/RegistrationStepper';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  parentSignupConfirmPaymentThunk,
  parentSignupCreatePaymentIntentThunk,
  parentSignupFinalizeThunk,
} from '../store/parentSignupThunks';
import { patchFlags } from '../store/parentSignupSlice';
import { setSession } from '../store/authSlice';
import { setHttpAuthToken } from '../api/http';
import { toastError, toastSuccess } from '../utils/toast';
import { KIOSK_CONFIG } from '../config';
import { useKioskT } from '../i18n/useKioskT';

interface KioskPaymentProps {
  onNavigate: (page: string) => void;
}

export default function KioskPayment({ onNavigate }: KioskPaymentProps) {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useAppDispatch();
  const t = useKioskT();

  const stripeKeyConfigured = Boolean(String(KIOSK_CONFIG.STRIPE_CLIENT_KEY ?? '').trim());

  const email = useAppSelector(s => s.parentSignup.data.email);
  const profile = useAppSelector(s => s.parentSignup.data);
  const otpVerified = useAppSelector(s => s.parentSignup.otpVerified);

  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!stripe || !elements) return;
    if (!otpVerified) {
      setError(t('payment.errOtp'));
      onNavigate('verification');
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setError(t('payment.errForm'));
      return;
    }

    setSubmitting(true);
    try {
      const piRes = await dispatch(parentSignupCreatePaymentIntentThunk({ email }));
      if (parentSignupCreatePaymentIntentThunk.rejected.match(piRes)) {
        const msg = (piRes.payload as string) || t('payment.errStart');
        setError(msg);
        toastError(msg);
        return;
      }
      const clientSecret = piRes.payload.clientSecret;
      dispatch(patchFlags({ paymentIntentClientSecret: clientSecret }));

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });
      if (result.error) {
        const msg = result.error.message ?? t('payment.errFailed');
        setError(msg);
        toastError(msg);
        return;
      }
      const pi = result.paymentIntent;
      if (!pi || pi.status !== 'succeeded') {
        const msg = t('payment.errIncomplete');
        setError(msg);
        toastError(msg);
        return;
      }
      dispatch(patchFlags({ paymentIntentId: pi.id }));

      // Save payment and finalize account
      await dispatch(parentSignupConfirmPaymentThunk({ paymentIntentId: pi.id }));
      const finalizeRes = await dispatch(
        parentSignupFinalizeThunk({
          paymentIntentId: pi.id,
          password: profile.password,
          profile: {
            email: profile.email,
            firstName: profile.firstName,
            lastName: profile.lastName,
            password: profile.password,
            phone: profile.phone,
            phoneType: profile.phoneType,
            plannedChildCount: Number(profile.plannedChildCount || '1'),
            preferredLanguage: profile.preferredLanguage,
            translationLanguage: profile.translationLanguage,
            address: {
              street: profile.street,
              unit: profile.unit,
              city: profile.city,
              state: profile.state,
              zip: profile.zipCode,
            },
            additionalGuardian:
              profile.hasAdditionalGuardian === 'yes'
                ? {
                    firstName: profile.guardian2FirstName,
                    lastName: profile.guardian2LastName,
                    relationship: profile.guardian2Relationship,
                    email: profile.guardian2Email,
                    phone: profile.guardian2Phone,
                    phoneType: profile.guardian2PhoneType,
                  }
                : undefined,
          },
        }),
      );
      if (parentSignupFinalizeThunk.rejected.match(finalizeRes)) {
        const msg = (finalizeRes.payload as string) || t('payment.errSignup');
        setError(msg);
        toastError(msg);
        return;
      }

      dispatch(setSession({ token: finalizeRes.payload.token, user: finalizeRes.payload.user }));
      setHttpAuthToken(finalizeRes.payload.token);
      toastSuccess(t('payment.toastAccountCreated'));
      onNavigate('payment-confirmation');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] py-8 px-8">
      <div className="w-full max-w-5xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          {/* Logo and Title */}
          <div className="text-center mb-10">
            <img src={logoImage} alt={t('logo.alt')} className="h-20 w-auto mx-auto mb-6" />
            <h1 className="text-[#58595B] mb-2 text-3xl">{t('scheduler.title')}</h1>
          </div>

          {/* Progress Stepper */}
          <RegistrationStepper currentStep={4} />

          {/* Content */}
          <div>
            <h2 className="text-[#58595B] text-center mb-4 text-2xl">{t('payment.title')}</h2>
            <p className="text-[#58595B]/70 text-center mb-10 text-lg">
              {t('payment.subtitle')}
            </p>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E8F4F8] rounded-xl p-10 mb-8 shadow-inner">
                {/* Secure Badge */}
                <div className="flex items-center justify-center gap-3 mb-10 pb-6 border-b-2 border-[rgba(88,89,91,0.2)]">
                  <Lock size={24} className="text-[#8CC63F]" />
                  <span className="text-lg text-[#58595B]">{t('payment.secure')}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-[#58595B] mb-2 text-lg">
                      {t('payment.cardDetails')} <span className="text-[#F05A28]">*</span>
                    </label>
                    <div className="px-5 py-4 text-lg border-2 border-[rgba(88,89,91,0.2)] rounded-lg bg-white shadow-md">
                      <CardElement options={{ hidePostalCode: true }} />
                    </div>
                    {!stripeKeyConfigured ? (
                      <p className="text-[#F05A28] mt-3 text-sm">
                        {t('payment.stripeMissing')}
                      </p>
                    ) : null}
                  </div>

                  {/* Amount Display */}
                  <div className="bg-white rounded-xl p-8 border-2 border-[rgba(88,89,91,0.2)] mt-8 shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[#58595B] text-lg">{t('payment.regFee')}</span>
                      <span className="text-[#58595B] text-lg">$10.00</span>
                    </div>
                    <div className="border-t-2 border-[rgba(88,89,91,0.2)] pt-4 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[#58595B] text-xl">{t('payment.total')}</span>
                        <span className="text-[#2F9CC5] text-3xl">$10.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {error ? <p className="text-[#F05A28] mb-4 text-center">{error}</p> : null}
              <div className="flex gap-5">
                <Button
                  type="button"
                  onClick={() => onNavigate('verification')}
                  variant="outline"
                  className="flex-1 py-4 text-xl border-2"
                >
                  {t('common.back')}
                </Button>
                <Button type="submit" className="flex-1 py-4 text-xl shadow-lg" disabled={submitting || !stripe || !elements}>
                  {submitting ? t('common.processing') : t('payment.complete')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
