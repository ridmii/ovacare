import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { api } from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Calendar,
  Filter,
  ChevronRight,
  Stethoscope,
  Heart,
  Baby,
  Award,
  Users,
  Video,
  MessageSquare,
  CheckCircle,
  X,
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';

type ActiveForm = 'specialist' | 'provider' | null;

interface SpecialistMatchForm {
  submitterName: string;
  submitterEmail: string;
  doctorName: string;
  specialty: string;
  location: string;
  details: string;
}

interface ProviderApplicationForm {
  name: string;
  specialty: string;
  description: string;
  email: string;
  phone: string;
}

const emptySpecialistForm: SpecialistMatchForm = {
  submitterName: '',
  submitterEmail: '',
  doctorName: '',
  specialty: '',
  location: '',
  details: '',
};

const emptyProviderForm: ProviderApplicationForm = {
  name: '',
  specialty: '',
  description: '',
  email: '',
  phone: '',
};

interface DoctorsPageProps {
  setActivePage: (page: string) => void;
}

interface ApiDoctor {
  _id?: string;
  id?: number | string;
  name: string;
  specialty: string;
  hospital?: string;
  location: string;
  experience: number | string;
  rating: number;
  languages?: string[];
  reviews?: number;
  distance?: string;
  image?: string;
  verified?: boolean;
  availableToday?: boolean;
  consultationFee?: string;
  about?: string;
  credentials?: string[];
  acceptsInsurance?: string[];
  officeHours?: string;
  nextAvailable?: string;
  categories?: string[];
}

function doctorKey(doctor: ApiDoctor): string {
  return String(doctor._id || doctor.id);
}

export function DoctorsPage({ setActivePage }: DoctorsPageProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<ApiDoctor | null>(null);
  const [doctors, setDoctors] = useState<ApiDoctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [doctorsLoadError, setDoctorsLoadError] = useState(false);
  const [bookingType, setBookingType] = useState<'video' | 'in_person' | null>(null);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [filterCity, setFilterCity] = useState('all');
  const [activeForm, setActiveForm] = useState<ActiveForm>(null);
  const [specialistForm, setSpecialistForm] = useState<SpecialistMatchForm>(emptySpecialistForm);
  const [providerForm, setProviderForm] = useState<ProviderApplicationForm>(emptyProviderForm);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');

  const cityOptions = [
    { id: 'all', label: t('doctors.filters.allCities') },
    { id: 'colombo', label: 'Colombo' },
    { id: 'kandy', label: 'Kandy' },
    { id: 'chilaw', label: 'Chilaw' },
  ];

  const openDoctorProfile = (doctor: ApiDoctor) => {
    setSelectedDoctor(doctor);
    setBookingType(null);
  };

  const closeDoctorProfile = () => {
    setSelectedDoctor(null);
    setBookingType(null);
  };

  const specialties = [
    { id: 'all', label: t('doctors.specialties.all'), icon: Stethoscope },
    { id: 'gynecology', label: t('doctors.specialties.gynecology'), icon: Heart },
    { id: 'endocrinology', label: t('doctors.specialties.endocrinology'), icon: Award },
    { id: 'fertility', label: t('doctors.specialties.fertility'), icon: Baby },
  ];

  const fallbackDoctors: ApiDoctor[] = [
    {
      id: 1,
      name: 'Dr. Suranga Hettipathirana',
      specialty: 'Obstetrics & Gynaecology (VOG)',
      rating: 4.9,
      reviews: 324,
      experience: '20 years',
      location: 'Colombo 07, Sri Lanka',
      distance: '2.1 km',
      image: '👨‍⚕️',
      verified: true,
      acceptsInsurance: ['SLIMHC', 'Lanka IOC Health', 'Ceylinco Healthcare'],
      availableToday: true,
      consultationFee: 'LKR 4,500',
      about:
        'Highly experienced Consultant Obstetrician & Gynaecologist. Expert in PCOS management, hormonal disorders, and gynaecological health in Sri Lankan women.',
      credentials: [
        'MBBS - University of Colombo',
        'MD - Obstetrics & Gynaecology',
        'MRCOG - UK',
        'Fellowship - Reproductive Medicine',
      ],
      languages: ['Sinhala', 'Tamil', 'English'],
      officeHours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-1PM',
      nextAvailable: 'Today, 2:30 PM',
      categories: ['gynecology'],
    },
    {
      id: 2,
      name: 'Dr. Nalinda Rodrigo',
      specialty: 'Obstetrics & Gynaecology',
      rating: 4.8,
      reviews: 289,
      experience: '18 years',
      location: 'Colombo 05, Sri Lanka',
      distance: '2.8 km',
      image: '👩‍⚕️',
      verified: true,
      acceptsInsurance: ['Janashakthi Insurance', 'Ceylinco General', 'AIA Insurance'],
      availableToday: true,
      consultationFee: 'LKR 4,000',
      about:
        "Consultant Obstetrician & Gynaecologist specializing in PCOS, reproductive health, and women's wellness. Known for patient-centered approach.",
      credentials: ['MBBS - University of Colombo', 'MD - Obstetrics & Gynaecology', 'MRCOG - UK'],
      languages: ['Sinhala', 'Tamil', 'English'],
      officeHours: 'Tue-Sat: 9AM-5PM',
      nextAvailable: 'Today, 3:00 PM',
      categories: ['gynecology'],
    },
    {
      id: 4,
      name: 'Dr. D Maruthini',
      specialty: 'Fertility & IVF Specialist',
      rating: 4.9,
      reviews: 312,
      experience: '19 years',
      location: 'Colombo 07, Sri Lanka',
      distance: '2.3 km',
      image: '👩‍⚕️',
      verified: true,
      acceptsInsurance: ['SLIMHC', 'Lanka IOC Health', 'Ceylinco Healthcare'],
      availableToday: true,
      consultationFee: 'LKR 5,500',
      about:
        'Consultant Gynaecologist, Fertility Specialist, and IVF Expert. Specializes in PCOS management, subfertility, and assisted reproductive techniques.',
      credentials: [
        'MBBS - University of Colombo',
        'MD - Obstetrics & Gynaecology',
        'Fellowship - Reproductive Medicine & IVF',
        'MRCOG - UK',
      ],
      languages: ['Sinhala', 'Tamil', 'English'],
      officeHours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-12PM',
      nextAvailable: 'Today, 4:00 PM',
      categories: ['gynecology', 'fertility'],
    },
    {
      id: 10,
      name: 'Prof. M Champika Gihan',
      specialty: 'Obstetrics & Gynaecology with Scanning',
      rating: 4.8,
      reviews: 312,
      experience: '22 years',
      location: 'Kandy, Sri Lanka',
      distance: '3.0 km',
      image: '👩‍⚕️',
      verified: true,
      acceptsInsurance: ['SLIMHC', 'Lanka IOC Health', 'Ceylinco Healthcare'],
      availableToday: true,
      consultationFee: 'LKR 4,500',
      about:
        'Professor and Senior Consultant Obstetrician & Gynaecologist. Specialist in gynaecological ultrasound and PCOS diagnosis.',
      credentials: [
        'MBBS - University of Peradeniya',
        'MD - Obstetrics & Gynaecology',
        'Diploma - Advanced Ultrasound',
        'Fellowship - Reproductive Medicine',
      ],
      languages: ['Sinhala', 'English'],
      officeHours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-12PM',
      nextAvailable: 'Today, 3:30 PM',
      categories: ['gynecology'],
    },
    {
      id: 7,
      name: 'Prof. A.K. Probhodana Ranaweera',
      specialty: 'Obstetrics & Gynaecology (VOG)',
      rating: 4.9,
      reviews: 401,
      experience: '25 years',
      location: 'Colombo 07, Sri Lanka',
      distance: '2.0 km',
      image: '👨‍⚕️',
      verified: true,
      acceptsInsurance: ['SLIMHC', 'Lanka IOC Health', 'Ceylinco Healthcare'],
      availableToday: true,
      consultationFee: 'LKR 6,000',
      about:
        "Professor and Senior Consultant Obstetrician & Gynaecologist. Leading expert in PCOS, reproductive medicine, and women's endocrine health.",
      credentials: [
        'MBBS - University of Colombo',
        'MD - Obstetrics & Gynaecology',
        'MRCOG - UK',
        'Fellowship - Reproductive Endocrinology',
      ],
      languages: ['Sinhala', 'Tamil', 'English'],
      officeHours: 'Mon-Fri: 8AM-6PM',
      nextAvailable: 'Today, 5:00 PM',
      categories: ['gynecology'],
    },
  ];

  useEffect(() => {
    let cancelled = false;

    const loadDoctors = async () => {
      setLoadingDoctors(true);
      setDoctorsLoadError(false);
      try {
        const { data } = await api.get('/api/doctors');
        if (!Array.isArray(data?.doctors)) {
          throw new Error('Invalid doctors response');
        }
        const list: ApiDoctor[] = data.doctors.map((doc: ApiDoctor) => ({
          ...doc,
          _id: doc._id != null ? String(doc._id) : doc.id != null ? String(doc.id) : undefined,
        }));
        if (!cancelled) setDoctors(list);
      } catch {
        if (!cancelled) {
          setDoctors([]);
          setDoctorsLoadError(true);
        }
      } finally {
        if (!cancelled) setLoadingDoctors(false);
      }
    };

    loadDoctors();
    return () => {
      cancelled = true;
    };
  }, []);

  // Only show fallback doctors after loading is complete and there was an error (not while still loading).
  // This prevents fallback doctors (with numeric ids instead of MongoDB _id) from being bookable.
  const sourceDoctors: ApiDoctor[] = doctors.length
    ? doctors
    : loadingDoctors
      ? []
      : doctorsLoadError
        ? []
        : fallbackDoctors;

  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const locationQuery = location.trim().toLowerCase();

    return sourceDoctors.filter((doctor: ApiDoctor) => {
      const categories = doctor.categories || [];
      const specialtyLower = doctor.specialty.toLowerCase();
      const normalizedSpecialty = specialtyLower.replace(/gynaecology/g, 'gynecology');

      const matchesSpecialty =
        selectedSpecialty === 'all' ||
        categories.includes(selectedSpecialty) ||
        normalizedSpecialty.includes(selectedSpecialty);

      const searchText = [
        doctor.name,
        doctor.specialty,
        doctor.location,
        doctor.hospital,
        doctor.about,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch = query === '' || searchText.includes(query);

      const locationText = [doctor.location, doctor.hospital, doctor.distance]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesLocation = locationQuery === '' || locationText.includes(locationQuery);

      const matchesCity = filterCity === 'all' || locationText.includes(filterCity);

      return matchesSpecialty && matchesSearch && matchesLocation && matchesCity;
    });
  }, [sourceDoctors, selectedSpecialty, searchQuery, location, filterCity]);

  const activeFilterCount = filterCity !== 'all' ? 1 : 0;

  const clearMoreFilters = () => {
    setFilterCity('all');
  };

  const openForm = (form: ActiveForm) => {
    setActiveForm(form);
    setFormMessage('');
    setFormError('');
  };

  const closeForm = () => {
    setActiveForm(null);
    setFormMessage('');
    setFormError('');
    setFormSubmitting(false);
  };

  const submitSpecialistMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormMessage('');
    setFormError('');
    try {
      const { data } = await api.post('/api/doctors/specialist-match', specialistForm);
      setFormMessage(data.message || t('doctors.forms.specialistMatch.success'));
      setSpecialistForm(emptySpecialistForm);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data?.error as string) || t('doctors.forms.specialistMatch.error')
        : t('doctors.forms.specialistMatch.error');
      setFormError(message);
    } finally {
      setFormSubmitting(false);
    }
  };

  const submitProviderApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormMessage('');
    setFormError('');
    try {
      const { data } = await api.post('/api/doctors/provider-application', providerForm);
      setFormMessage(data.message || t('doctors.forms.providerNetwork.success'));
      setProviderForm(emptyProviderForm);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data?.error as string) || t('doctors.forms.providerNetwork.error')
        : t('doctors.forms.providerNetwork.error');
      setFormError(message);
    } finally {
      setFormSubmitting(false);
    }
  };

  const renderFormModal = () => {
    const isSpecialist = activeForm === 'specialist';

    return (
      <AnimatePresence>
        {activeForm && (
          <motion.div
            key="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              key="modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-lg"
            >
              <GlassCard className="w-full p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-ovacare-navy">
                      {isSpecialist
                        ? t('doctors.forms.specialistMatch.title')
                        : t('doctors.forms.providerNetwork.title')}
                    </h3>
                    <p className="text-sm text-ovacare-gray mt-1">
                      {isSpecialist
                        ? t('doctors.forms.specialistMatch.subtitle')
                        : t('doctors.forms.providerNetwork.subtitle')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeForm}
                    className="text-ovacare-gray hover:text-ovacare-navy"
                    aria-label={t('common.close')}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {formMessage ? (
                  <div className="mb-4 rounded-xl border border-[#58C995]/35 bg-[#58C995]/10 p-4 text-sm text-[#58C995]">
                    {formMessage}
                  </div>
                ) : (
                  <form
                    onSubmit={isSpecialist ? submitSpecialistMatch : submitProviderApplication}
                    className="space-y-4"
                  >
                    {isSpecialist ? (
                      <>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.yourName')}
                          </label>
                          <input
                            type="text"
                            value={specialistForm.submitterName}
                            onChange={(e) =>
                              setSpecialistForm({
                                ...specialistForm,
                                submitterName: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.yourEmail')}
                          </label>
                          <input
                            type="email"
                            value={specialistForm.submitterEmail}
                            onChange={(e) =>
                              setSpecialistForm({
                                ...specialistForm,
                                submitterEmail: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.doctorName')} *
                          </label>
                          <input
                            type="text"
                            required
                            value={specialistForm.doctorName}
                            onChange={(e) =>
                              setSpecialistForm({ ...specialistForm, doctorName: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.specialty')} *
                          </label>
                          <input
                            type="text"
                            required
                            value={specialistForm.specialty}
                            onChange={(e) =>
                              setSpecialistForm({ ...specialistForm, specialty: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.location')} *
                          </label>
                          <input
                            type="text"
                            required
                            value={specialistForm.location}
                            onChange={(e) =>
                              setSpecialistForm({ ...specialistForm, location: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.specialistMatch.details')}
                          </label>
                          <textarea
                            rows={4}
                            value={specialistForm.details}
                            onChange={(e) =>
                              setSpecialistForm({ ...specialistForm, details: e.target.value })
                            }
                            placeholder={t('doctors.forms.specialistMatch.detailsPlaceholder')}
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.providerNetwork.name')} *
                          </label>
                          <input
                            type="text"
                            required
                            value={providerForm.name}
                            onChange={(e) =>
                              setProviderForm({ ...providerForm, name: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.providerNetwork.specialty')} *
                          </label>
                          <input
                            type="text"
                            required
                            value={providerForm.specialty}
                            onChange={(e) =>
                              setProviderForm({ ...providerForm, specialty: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.providerNetwork.description')} *
                          </label>
                          <textarea
                            rows={4}
                            required
                            value={providerForm.description}
                            onChange={(e) =>
                              setProviderForm({ ...providerForm, description: e.target.value })
                            }
                            placeholder={t('doctors.forms.providerNetwork.descriptionPlaceholder')}
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.providerNetwork.email')}
                          </label>
                          <input
                            type="email"
                            value={providerForm.email}
                            onChange={(e) =>
                              setProviderForm({ ...providerForm, email: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-[#F4F0FA]">
                            {t('doctors.forms.providerNetwork.phone')}
                          </label>
                          <input
                            type="tel"
                            value={providerForm.phone}
                            onChange={(e) =>
                              setProviderForm({ ...providerForm, phone: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    {formError && <p className="text-sm text-[#F17F91]">{formError}</p>}

                    <GradientButton
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={formSubmitting}
                    >
                      {formSubmitting
                        ? t('common.loading')
                        : isSpecialist
                          ? t('doctors.forms.specialistMatch.submit')
                          : t('doctors.forms.providerNetwork.submit')}
                    </GradientButton>
                  </form>
                )}
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  const getBookableDoctorId = (doctor: ApiDoctor): string | null => {
    if (doctor._id) return String(doctor._id);
    if (doctors.length > 0 && doctor.id != null) return String(doctor.id);
    return null;
  };

  const specialtyLabel = (id: string) => specialties.find((s) => s.id === id)?.label ?? id;

  if (selectedDoctor) {
    const selectedDoctorBookId = getBookableDoctorId(selectedDoctor);
    const canBookSelectedDoctor = Boolean(bookingType && selectedDoctorBookId);
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Back Button */}
          <button
            onClick={closeDoctorProfile}
            className="flex items-center gap-2 text-ovacare-purple hover:text-ovacare-deep transition-colors"
          >
            ← {t('common.back')}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Doctor Profile */}
            <div className="lg:col-span-2 space-y-6">
              <GlassCard className="p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-ovacare-purple to-ovacare-pink flex items-center justify-center text-4xl">
                    {selectedDoctor.image || '👩‍⚕️'}
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-ovacare-navy mb-2">
                      {selectedDoctor.name}
                    </h1>
                    <p className="text-lg text-ovacare-purple font-medium mb-3">
                      {selectedDoctor.specialty}
                    </p>
                    {selectedDoctor.location && (
                      <div className="flex items-center gap-1 text-sm text-ovacare-gray">
                        <MapPin className="w-4 h-4 text-ovacare-purple" />
                        <span>{selectedDoctor.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {(selectedDoctor.categories?.length ?? 0) > 0 && (
                  <div className="mb-6">
                    <h3 className="font-bold text-ovacare-navy mb-3">
                      {t('doctors.profile.specializations')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDoctor.categories!.map((category) => (
                        <span
                          key={category}
                          className="bg-ovacare-purple/10 text-ovacare-purple px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {specialtyLabel(category)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDoctor.about && (
                  <div>
                    <h3 className="font-bold text-ovacare-navy mb-3">
                      {t('doctors.profile.aboutDoctor')}
                    </h3>
                    <p className="text-ovacare-gray leading-relaxed">{selectedDoctor.about}</p>
                  </div>
                )}
              </GlassCard>
            </div>

            {/* Booking Sidebar */}
            <div className="space-y-6">
              <GlassCard className="p-6">
                <div className="text-center mb-6">
                  <h3 className="font-bold text-ovacare-navy mb-2">
                    {t('doctors.doctorCard.bookConsultation')}
                  </h3>
                  <p className="text-sm text-ovacare-gray">
                    {t('doctors.booking.nextAvailable', { defaultValue: 'Next available:' })}{' '}
                    {selectedDoctor.nextAvailable}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium text-ovacare-navy">
                    {t('doctors.booking.selectConsultationType')}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setBookingType('video')}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${bookingType === 'video'
                          ? 'border-[#908BFA] bg-[#908BFA]/15 text-[#F4F0FA]'
                          : 'border-[#302B43] bg-[#171524] text-[#B8B1CC] hover:border-[#908BFA]/50 hover:text-[#F4F0FA]'
                        }`}
                    >
                      <Video className="h-4 w-4 shrink-0" />
                      {t('doctors.booking.videoConsultation')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingType('in_person')}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${bookingType === 'in_person'
                          ? 'border-[#908BFA] bg-[#908BFA]/15 text-[#F4F0FA]'
                          : 'border-[#302B43] bg-[#171524] text-[#B8B1CC] hover:border-[#908BFA]/50 hover:text-[#F4F0FA]'
                        }`}
                    >
                      <MapPin className="h-4 w-4 shrink-0" />
                      {t('doctors.booking.inPersonAppointment')}
                    </button>
                  </div>

                  <GradientButton
                    size="lg"
                    className="w-full"
                    disabled={!canBookSelectedDoctor}
                    onClick={() => {
                      if (bookingType && selectedDoctorBookId) {
                        navigate(`/booking/${selectedDoctorBookId}`, {
                          state: { consultationType: bookingType },
                        });
                      }
                    }}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    {t('doctors.doctorCard.bookConsultation')}
                  </GradientButton>
                </div>

                <div className="mt-6 rounded-xl border border-[#58C995]/30 bg-[#58C995]/10 p-4">
                  <div className="mb-1.5 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#58C995]" />
                    <span className="text-sm font-semibold text-[#58C995]">
                      {t('doctorsRedesign.demoSchedulingTitle')}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#B8B1CC]">
                    {t('doctorsRedesign.demoSchedulingNote')}
                  </p>
                </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {renderFormModal()}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#302B43] bg-[#1C192B] px-4 py-1.5 text-xs font-semibold text-[#908BFA]">
            <Stethoscope className="h-3.5 w-3.5" />
            {t('doctorsRedesign.directoryBadge')}
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-4xl lg:text-5xl">
            {t('doctors.pageTitle')}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#B8B1CC] sm:text-lg">
            {t('doctors.pageSubtitle')}
          </p>
        </div>

        {/* Demonstration Data Notice */}
        <div className="mb-8 rounded-2xl border border-[#F3BE73]/35 bg-[#F3BE73]/10 p-4 text-center text-xs leading-relaxed text-[#B8B1CC] sm:text-sm">
          <strong className="text-[#F3BE73]">{t('doctorsRedesign.demoNoticeLabel')}</strong>{' '}
          {t('doctorsRedesign.demoNoticeBody')}
        </div>

        {/* Search & Filters */}
        <GlassCard className="mb-8 p-5 sm:p-6" elevated>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Search */}
            <div className="relative lg:col-span-4">
              <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#888197]" />
              <input
                type="text"
                placeholder={t('doctors.list.searchByNameOrSpecialty')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search doctors by name or specialty"
                className="w-full rounded-xl border border-[#302B43] bg-[#171524] py-3 pl-10 pr-4 text-sm text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
              />
            </div>

            {/* Location */}
            <div className="relative lg:col-span-3">
              <MapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#888197]" />
              <input
                type="text"
                placeholder={t('doctors.list.locationPlaceholder')}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Filter doctors by location"
                className="w-full rounded-xl border border-[#302B43] bg-[#171524] py-3 pl-10 pr-4 text-sm text-[#F4F0FA] placeholder-[#888197] focus:border-[#908BFA] focus:outline-none"
              />
            </div>

            {/* Specialty Filter */}
            <div className="lg:col-span-3">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                aria-label="Filter by specialty"
                className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-3 text-sm text-[#F4F0FA] focus:border-[#908BFA] focus:outline-none"
              >
                {specialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.id} className="bg-[#1C192B]">
                    {specialty.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <div className="lg:col-span-2">
              <GradientButton size="md" className="h-full w-full">
                <Search className="h-4 w-4" />
                {t('doctors.list.searchButton')}
              </GradientButton>
            </div>
          </div>
        </GlassCard>

        {/* Specialty Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {specialties.map((specialty) => (
            <button
              key={specialty.id}
              type="button"
              onClick={() => setSelectedSpecialty(specialty.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${selectedSpecialty === specialty.id
                  ? 'ovacare-gradient-bg text-[#12111E] shadow-ovacare-glow'
                  : 'border border-[#302B43] bg-[#1C192B] text-[#B8B1CC] hover:border-[#908BFA]/50 hover:text-[#F4F0FA]'
                }`}
            >
              <specialty.icon className="h-4 w-4" />
              {specialty.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-ovacare-navy">
              {t('doctors.list.specialistsFound', { count: filteredDoctors.length })}
            </h2>
            <div className="flex items-center gap-4 text-sm">
              {loadingDoctors && <span className="text-ovacare-gray">{t('common.loading')}</span>}
              {doctorsLoadError && <span className="text-red-600">{t('common.error')}</span>}
              <button
                type="button"
                onClick={() => setShowMoreFilters((prev) => !prev)}
                className={`flex items-center gap-2 transition-colors ${showMoreFilters || activeFilterCount > 0
                    ? 'text-ovacare-deep font-medium'
                    : 'text-ovacare-purple hover:text-ovacare-deep'
                  }`}
              >
                <Filter className="w-4 h-4" />
                {t('doctors.list.moreFilters')}
                {activeFilterCount > 0 && (
                  <span className="bg-ovacare-purple text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {showMoreFilters && (
            <GlassCard className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-ovacare-navy">{t('doctors.list.moreFilters')}</h3>
                <button
                  type="button"
                  onClick={() => setShowMoreFilters(false)}
                  className="text-ovacare-gray hover:text-ovacare-navy"
                  aria-label={t('common.close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ovacare-navy mb-2">
                    {t('doctors.filters.location')}
                  </label>
                  <select
                    value={filterCity}
                    onChange={(e) => setFilterCity(e.target.value)}
                    className="w-full rounded-xl border border-[#302B43] bg-[#171524] px-4 py-2.5 text-sm text-[#F4F0FA] focus:border-[#908BFA] focus:outline-none"
                  >
                    {cityOptions.map((city) => (
                      <option key={city.id} value={city.id} className="bg-[#1C192B]">
                        {city.label}
                      </option>
                    ))}
                  </select>
                </div>
                {activeFilterCount > 0 && (
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={clearMoreFilters}
                      className="text-sm text-ovacare-purple hover:text-ovacare-deep font-medium"
                    >
                      {t('doctors.list.clearFilters')}
                    </button>
                  </div>
                )}
              </div>
            </GlassCard>
          )}

          {filteredDoctors.length === 0 && !loadingDoctors && (
            <p className="text-center text-ovacare-gray py-8">{t('doctors.noResultsFound')}</p>
          )}

          {/* Doctor Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDoctors.map((doctor, i) => (
              <motion.div
                key={doctorKey(doctor)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                <GlassCard
                  className="cursor-pointer p-6 transition-all duration-300"
                  hover
                  onClick={() => openDoctorProfile(doctor)}
                >
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="ovacare-gradient-bg flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-ovacare-glow">
                      {doctor.image || '👩‍⚕️'}
                    </div>

                    {/* Main Info */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-heading text-base font-bold text-[#F4F0FA]">
                            {doctor.name}
                          </h3>
                          <p className="text-sm font-medium text-[#908BFA]">{doctor.specialty}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 shrink-0 text-[#888197]" />
                      </div>

                      {/* Location & Experience */}
                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B8B1CC]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#F18BAF]" />
                          {doctor.location}
                        </span>
                        {doctor.experience && (
                          <span className="text-[#888197]">• {doctor.experience}</span>
                        )}
                      </div>

                      {/* Languages */}
                      {doctor.languages && doctor.languages.length > 0 && (
                        <div className="mb-4 flex flex-wrap gap-1.5">
                          {doctor.languages.map((lang) => (
                            <span
                              key={lang}
                              className="rounded-full border border-[#302B43] bg-[#242037] px-2.5 py-0.5 text-[11px] font-medium text-[#B8B1CC]"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Quick Actions */}
                      <div className="flex gap-2">
                        {getBookableDoctorId(doctor) ? (
                          <Link
                            to={`/booking/${getBookableDoctorId(doctor)}`}
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1"
                          >
                            <span className="flex w-full justify-center rounded-xl border border-[#908BFA]/35 bg-[#908BFA]/15 py-2 text-sm font-semibold text-[#F4F0FA] transition-colors hover:bg-[#908BFA]/25">
                              {t('doctors.doctorCard.bookConsultation')}
                            </span>
                          </Link>
                        ) : (
                          <span className="flex flex-1 cursor-not-allowed justify-center rounded-xl border border-[#302B43] bg-[#171524] py-2 text-sm font-medium text-[#888197]">
                            {t('doctorsRedesign.demoProfile')}
                          </span>
                        )}
                        <button
                          type="button"
                          aria-label={t('doctorsRedesign.viewDoctorDetails')}
                          className="rounded-xl border border-[#302B43] bg-[#242037] px-3 py-2 text-[#B8B1CC] transition-colors hover:border-[#908BFA]/50 hover:text-[#F4F0FA]"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-8">
            <h3 className="text-2xl font-bold text-ovacare-navy mb-4">{t('doctors.cta.title')}</h3>
            <p className="text-ovacare-gray mb-6 max-w-2xl mx-auto">{t('doctors.cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton size="lg" onClick={() => openForm('provider')}>
                <Users className="w-5 h-5 mr-2" />
                {t('doctors.forms.providerNetwork.title')}
              </GradientButton>
              <GradientButton variant="outline" size="lg" onClick={() => openForm('specialist')}>
                <MessageSquare className="w-5 h-5 mr-2" />
                {t('doctors.forms.specialistMatch.title')}
              </GradientButton>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
