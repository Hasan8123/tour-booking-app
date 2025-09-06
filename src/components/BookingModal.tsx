import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Calendar, Users, Phone, Mail, User, ChevronDown } from 'lucide-react';
import PaymentModal from './PaymentModal';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: {
    title: string;
    price: string;
    id: number;
  } | null;
}

interface BookingDetails {
  fullName: string;
  email: string;
  phone: string;
  countryCode: string;
  tourDate: string;
  adults: number;
  children: number;
}

const countryCodes = [
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+7', country: 'Russia', flag: '🇷🇺' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
  { code: '+974', country: 'Qatar', flag: '🇶🇦' },
  { code: '+973', country: 'Bahrain', flag: '🇧🇭' },
  { code: '+968', country: 'Oman', flag: '🇴🇲' },
  { code: '+962', country: 'Jordan', flag: '🇯🇴' },
  { code: '+961', country: 'Lebanon', flag: '🇱🇧' },
  { code: '+90', country: 'Turkey', flag: '🇹🇷' },
  { code: '+98', country: 'Iran', flag: '🇮🇷' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+852', country: 'Hong Kong', flag: '🇭🇰' },
  { code: '+886', country: 'Taiwan', flag: '🇹🇼' },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭' },
  { code: '+43', country: 'Austria', flag: '🇦🇹' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
  { code: '+32', country: 'Belgium', flag: '🇧🇪' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  { code: '+47', country: 'Norway', flag: '🇳🇴' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰' },
  { code: '+358', country: 'Finland', flag: '🇫🇮' },
  { code: '+48', country: 'Poland', flag: '🇵🇱' },
  { code: '+420', country: 'Czech Republic', flag: '🇨🇿' },
  { code: '+36', country: 'Hungary', flag: '🇭🇺' },
  { code: '+40', country: 'Romania', flag: '🇷🇴' },
  { code: '+30', country: 'Greece', flag: '🇬🇷' },
  { code: '+351', country: 'Portugal', flag: '🇵🇹' },
  { code: '+353', country: 'Ireland', flag: '🇮🇪' },
  { code: '+354', country: 'Iceland', flag: '🇮🇸' },
  { code: '+372', country: 'Estonia', flag: '🇪🇪' },
  { code: '+371', country: 'Latvia', flag: '🇱🇻' },
  { code: '+370', country: 'Lithuania', flag: '🇱🇹' },
  { code: '+385', country: 'Croatia', flag: '🇭🇷' },
  { code: '+381', country: 'Serbia', flag: '🇷🇸' },
  { code: '+387', country: 'Bosnia', flag: '🇧🇦' },
  { code: '+389', country: 'North Macedonia', flag: '🇲🇰' },
  { code: '+383', country: 'Kosovo', flag: '🇽🇰' },
  { code: '+382', country: 'Montenegro', flag: '🇲🇪' },
  { code: '+386', country: 'Slovenia', flag: '🇸🇮' },
  { code: '+421', country: 'Slovakia', flag: '🇸🇰' },
  { code: '+359', country: 'Bulgaria', flag: '🇧🇬' },
  { code: '+355', country: 'Albania', flag: '🇦🇱' },
  { code: '+356', country: 'Malta', flag: '🇲🇹' },
  { code: '+357', country: 'Cyprus', flag: '🇨🇾' },
  { code: '+212', country: 'Morocco', flag: '🇲🇦' },
  { code: '+213', country: 'Algeria', flag: '🇩🇿' },
  { code: '+216', country: 'Tunisia', flag: '🇹🇳' },
  { code: '+218', country: 'Libya', flag: '🇱🇾' },
  { code: '+251', country: 'Ethiopia', flag: '🇪🇹' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
  { code: '+255', country: 'Tanzania', flag: '🇹🇿' },
  { code: '+256', country: 'Uganda', flag: '🇺🇬' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
  { code: '+233', country: 'Ghana', flag: '🇬🇭' },
  { code: '+54', country: 'Argentina', flag: '🇦🇷' },
  { code: '+56', country: 'Chile', flag: '🇨🇱' },
  { code: '+57', country: 'Colombia', flag: '🇨🇴' },
  { code: '+58', country: 'Venezuela', flag: '🇻🇪' },
  { code: '+51', country: 'Peru', flag: '🇵🇪' },
  { code: '+593', country: 'Ecuador', flag: '🇪🇨' },
  { code: '+595', country: 'Paraguay', flag: '🇵🇾' },
  { code: '+598', country: 'Uruguay', flag: '🇺🇾' },
  { code: '+591', country: 'Bolivia', flag: '🇧🇴' }
];

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, selectedPackage }) => {
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+971',
    tourDate: '',
    adults: 1,
    children: 0
  });
  const [errors, setErrors] = useState<Partial<BookingDetails>>({});
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      setBookingDetails({
        fullName: '',
        email: '',
        phone: '',
        countryCode: '+971',
        tourDate: '',
        adults: 1,
        children: 0
      });
      setErrors({});
      setIsCountryDropdownOpen(false);
      setShowPaymentModal(false);
    }
  }, [isOpen]);

  if (!isOpen || !selectedPackage) return null;

  // Show payment modal if it's open
  if (showPaymentModal) {
    return (
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={onClose}
        onBack={() => setShowPaymentModal(false)}
        bookingDetails={bookingDetails}
        selectedPackage={selectedPackage}
      />
    );
  }

  const handleInputChange = (field: keyof BookingDetails, value: string | number) => {
    setBookingDetails(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<BookingDetails> = {};

    // Full Name validation
    if (!bookingDetails.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    // Email validation
    if (!bookingDetails.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingDetails.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Phone validation
    if (!bookingDetails.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (bookingDetails.phone.trim()) {
      const phoneDigits = bookingDetails.phone.replace(/\s/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 13) {
        newErrors.phone = '7-13 digits required';
      }
    }

    // Date validation
    if (!bookingDetails.tourDate) {
      newErrors.tourDate = 'Tour date is required';
    } else {
      const selectedDate = new Date(bookingDetails.tourDate);
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      if (selectedDate < tomorrow) {
        newErrors.tourDate = 'Date cannot be in past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateForm()) {
      setShowPaymentModal(true);
    }
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const sixMonthsLater = new Date();
    sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);
    return sixMonthsLater.toISOString().split('T')[0];
  };

  const isFormValid = () => {
    return (
      bookingDetails.fullName.trim() &&
      bookingDetails.email.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingDetails.email) &&
      bookingDetails.phone.trim() &&
      bookingDetails.phone.replace(/\s/g, '').length >= 7 && 
      bookingDetails.phone.replace(/\s/g, '').length <= 13 &&
      bookingDetails.tourDate &&
      bookingDetails.adults >= 1
    );
  };

  const formatPhoneInput = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Limit to 13 digits
    const limited = digits.slice(0, 13);
    // Format as XXX XXX XXX
    if (limited.length >= 6) {
      return `${limited.slice(0, 3)} ${limited.slice(3, 6)} ${limited.slice(6)}`;
    } else if (limited.length >= 3) {
      return `${limited.slice(0, 3)} ${limited.slice(3)}`;
    }
    return limited;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneInput(e.target.value);
    handleInputChange('phone', formatted);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 max-h-[90vh] overflow-hidden transform animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display' }}>
            Book {selectedPackage.title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User size={16} className="inline mr-2 text-amber-600" />
                Full Name *
              </label>
              <input
                type="text"
                value={bookingDetails.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                  errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-amber-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail size={16} className="inline mr-2 text-amber-600" />
                Email Address *
              </label>
              <input
                type="email"
                value={bookingDetails.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                  errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-amber-300'
                }`}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone size={16} className="inline mr-2 text-amber-600" />
                Phone Number *
              </label>
              <div className="flex relative">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                    className="flex items-center px-3 py-3 bg-amber-50 border border-r-0 border-gray-300 rounded-l-lg hover:bg-amber-100 transition-colors min-w-[100px]"
                  >
                    <span className="text-sm mr-1">
                      {countryCodes.find(c => c.code === bookingDetails.countryCode)?.flag}
                    </span>
                    <span className="text-gray-700 text-sm font-medium mr-1">
                      {bookingDetails.countryCode}
                    </span>
                    <ChevronDown size={14} className="text-gray-500" />
                  </button>
                  
                  {isCountryDropdownOpen && (
                    <div className="absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto w-64 mt-1">
                      {countryCodes.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          onClick={() => {
                            handleInputChange('countryCode', country.code);
                            setIsCountryDropdownOpen(false);
                          }}
                          className="w-full flex items-center px-3 py-2 hover:bg-amber-50 transition-colors text-left"
                        >
                          <span className="mr-2">{country.flag}</span>
                          <span className="text-sm font-medium mr-2">{country.code}</span>
                          <span className="text-sm text-gray-600">{country.country}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  type="tel"
                  value={bookingDetails.phone}
                  onChange={handlePhoneChange}
                  className={`flex-1 px-4 py-3 border rounded-r-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                    errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-amber-300'
                  }`}
                  placeholder={bookingDetails.countryCode === '+971' ? '50 123 4567' : 'Phone number'}
                  maxLength={17}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.phone}</p>
              )}
            </div>

            {/* Tour Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar size={16} className="inline mr-2 text-amber-600" />
                Tour Date *
              </label>
              <input
                type="date"
                value={bookingDetails.tourDate}
                onChange={(e) => handleInputChange('tourDate', e.target.value)}
                min={getMinDate()}
                max={getMaxDate()}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                  errors.tourDate ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-amber-300'
                }`}
              />
              {errors.tourDate && (
                <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.tourDate}</p>
              )}
              <p className="text-gray-500 text-sm mt-1">Available dates: Tomorrow to 6 months ahead</p>
            </div>

            {/* Number of Adults */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users size={16} className="inline mr-2 text-amber-600" />
                Number of Adults *
              </label>
              <input
                type="number"
                value={bookingDetails.adults}
                onChange={(e) => handleInputChange('adults', parseInt(e.target.value) || 1)}
                min="1"
                max="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 hover:border-amber-300"
              />
            </div>

            {/* Children */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Children Below 4 (Free)
              </label>
              <input
                type="number"
                value={bookingDetails.children}
                onChange={(e) => handleInputChange('children', parseInt(e.target.value) || 0)}
                min="0"
                max="2"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 hover:border-amber-300"
              />
              <p className="text-amber-600 text-sm mt-1 font-medium">Max 2 free children per booking</p>
            </div>

            {/* Proceed Button */}
            <div className="pt-4">
              <button
                onClick={handleProceedToPayment}
                disabled={!isFormValid()}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center ${
                  isFormValid()
                    ? 'bg-red-600 hover:bg-red-700 text-white hover:scale-105 shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Proceed to Payment
                <ArrowRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
