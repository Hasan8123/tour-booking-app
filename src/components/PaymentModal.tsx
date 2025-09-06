import React, { useState, useEffect } from 'react';
import { ArrowLeft, CreditCard, Calendar, Users, Loader2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';

// Initialize Stripe (you'll need to replace with your publishable key)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  bookingDetails: {
    fullName: string;
    email: string;
    phone: string;
    countryCode: string;
    tourDate: string;
    adults: number;
    children: number;
  };
  selectedPackage: {
    title: string;
    price: string;
    id: number;
  };
}

interface PaymentFormProps {
  bookingDetails: PaymentModalProps['bookingDetails'];
  selectedPackage: PaymentModalProps['selectedPackage'];
  onBack: () => void;
  onClose: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ bookingDetails, selectedPackage, onBack, onClose }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardholderName, setCardholderName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [cardErrors, setCardErrors] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });

  // Calculate pricing
  const basePrice = parseInt(selectedPackage.price.replace(/[^\d]/g, '')) || 250;
  const subtotal = basePrice * bookingDetails.adults;
  const total = subtotal;

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#374151',
        fontFamily: 'Poppins, sans-serif',
        '::placeholder': {
          color: '#9CA3AF',
        },
        padding: '12px',
      },
      invalid: {
        color: '#EF4444',
        iconColor: '#EF4444',
      },
    },
  };

  const handleCardElementChange = (elementType: string) => (event: any) => {
    if (event.error) {
      setCardErrors(prev => ({
        ...prev,
        [elementType]: event.error.message
      }));
    } else {
      setCardErrors(prev => ({
        ...prev,
        [elementType]: ''
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setPaymentError(null);

    const cardElement = elements.getElement(CardNumberElement);
    
    if (!cardElement) {
      setPaymentError('Card information is required');
      setIsProcessing(false);
      return;
    }

    if (!cardholderName.trim()) {
      setPaymentError('Cardholder name is required');
      setIsProcessing(false);
      return;
    }

    try {
      // Create payment method
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: cardholderName,
          email: bookingDetails.email,
        },
      });

      if (error) {
        setPaymentError(error.message || 'Payment failed');
        setIsProcessing(false);
        return;
      }

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Success - show confirmation
      alert(`Payment successful!\n\nBooking confirmed for ${selectedPackage.title}\nDate: ${bookingDetails.tourDate}\nTotal: AED ${total}\n\nConfirmation details will be sent to ${bookingDetails.email}`);
      onClose();

    } catch (err) {
      setPaymentError('Payment processing failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isFormValid = () => {
    return cardholderName.trim() && 
           !cardErrors.cardNumber && 
           !cardErrors.cardExpiry && 
           !cardErrors.cardCvc &&
           !isProcessing;
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-hidden">
      {/* Header */}
      <div className="flex items-center p-6 border-b border-gray-200 bg-gradient-to-r from-amber-50 to-orange-50">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 mr-3"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'Playfair Display' }}>
            Complete Your Booking
          </h2>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium">{selectedPackage.title}</span>
            <span className="mx-2">•</span>
            <Calendar size={14} className="mr-1" />
            <span>{formatDate(bookingDetails.tourDate)}</span>
            <span className="mx-2">•</span>
            <Users size={14} className="mr-1" />
            <span>{bookingDetails.adults} Adult{bookingDetails.adults > 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Payment Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <CreditCard size={20} className="mr-2 text-amber-600" />
              Payment Information
            </h3>

            {/* Cardholder Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name on Card *
              </label>
              <input
                type="text"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 hover:border-amber-300"
                placeholder="Enter cardholder name"
              />
            </div>

            {/* Card Number */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number *
              </label>
              <div className="relative">
                <div className="w-full px-4 py-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-amber-500 focus-within:border-transparent transition-all duration-200 hover:border-amber-300">
                  <CardNumberElement
                    options={cardElementOptions}
                    onChange={handleCardElementChange('cardNumber')}
                  />
                </div>
              </div>
              {cardErrors.cardNumber && (
                <p className="text-red-500 text-sm mt-1">{cardErrors.cardNumber}</p>
              )}
            </div>

            {/* Expiry and CVC */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date *
                </label>
                <div className="w-full px-4 py-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-amber-500 focus-within:border-transparent transition-all duration-200 hover:border-amber-300">
                  <CardExpiryElement
                    options={cardElementOptions}
                    onChange={handleCardElementChange('cardExpiry')}
                  />
                </div>
                {cardErrors.cardExpiry && (
                  <p className="text-red-500 text-sm mt-1">{cardErrors.cardExpiry}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVC *
                </label>
                <div className="w-full px-4 py-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-amber-500 focus-within:border-transparent transition-all duration-200 hover:border-amber-300">
                  <CardCvcElement
                    options={cardElementOptions}
                    onChange={handleCardElementChange('cardCvc')}
                  />
                </div>
                {cardErrors.cardCvc && (
                  <p className="text-red-500 text-sm mt-1">{cardErrors.cardCvc}</p>
                )}
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-3">Price Breakdown</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({bookingDetails.adults} Adult{bookingDetails.adults > 1 ? 's' : ''})</span>
                <span>AED {subtotal}</span>
              </div>
              {bookingDetails.children > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>{bookingDetails.children} kid{bookingDetails.children > 1 ? 's' : ''} under 4 free</span>
                  <span>AED 0</span>
                </div>
              )}
              <div className="border-t border-gray-300 pt-2 mt-2">
                <div className="flex justify-between text-gray-800 font-bold text-lg">
                  <span>Total</span>
                  <span>AED {total}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {paymentError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600 text-sm">{paymentError}</p>
              <button
                type="button"
                onClick={() => setPaymentError(null)}
                className="text-red-600 text-sm underline mt-2 hover:text-red-700"
              >
                Try again
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center ${
              isFormValid()
                ? 'bg-red-600 hover:bg-red-700 text-white hover:scale-105 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="animate-spin mr-2" />
                Processing...
              </>
            ) : (
              `Pay AED ${total}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onBack, bookingDetails, selectedPackage }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <Elements stripe={stripePromise}>
        <PaymentForm
          bookingDetails={bookingDetails}
          selectedPackage={selectedPackage}
          onBack={onBack}
          onClose={onClose}
        />
      </Elements>
    </div>
  );
};

export default PaymentModal;