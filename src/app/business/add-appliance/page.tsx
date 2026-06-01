'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import { useDashboardStore, ListingItem, DraftListing } from '@/lib/store';
import ListingStepper from '@/components/listing/ListingStepper';
import ApplianceDetailsForm from '@/components/listing/ApplianceDetailsForm';
import PhotoUploader from '@/components/listing/PhotoUploader';
import PricingSection from '@/components/listing/PricingSection';
import AvailabilityCalendar from '@/components/listing/AvailabilityCalendar';
import ReviewPreview from '@/components/listing/ReviewPreview';
import PublishSuccess from '@/components/listing/PublishSuccess';

const STEPS = [
  { number: 1, name: 'Appliance Details', description: 'Specifications & Condition' },
  { number: 2, name: 'Photos', description: 'Add 3 to 10 photos of item' },
  { number: 3, name: 'Pricing', description: 'Set rates & deposits' },
  { number: 4, name: 'Availability', description: 'Set calendar & rules' },
  { number: 5, name: 'Review & Publish', description: 'Final check & publication' },
];

function AddApplianceWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resumeId = searchParams ? searchParams.get('resume') : null;

  const { addListing, saveDraft, deleteDraft, drafts, initializeStore } = useDashboardStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [isPublished, setIsPublished] = useState(false);
  const [newListingId, setNewListingId] = useState('');
  const [draftId, setDraftId] = useState<string>('');

  // Combined Form State
  const [formData, setFormData] = useState<Partial<ListingItem & DraftListing>>({
    category: '',
    title: '',
    brand: '',
    modelNumber: '',
    condition: 'Good',
    description: '',
    features: [],
    images: [],
    pricePerDay: '',
    weeklyPrice: '',
    monthlyPrice: '',
    securityDeposit: '',
    blockedDates: [],
    minRental: 2,
    maxRental: 30,
    deliveryAvailable: true,
    installationAvailable: false,
  });

  // 1. Initialize store data client-side
  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  // 2. Load draft if resume ID is specified in URL query
  useEffect(() => {
    if (resumeId && drafts.length > 0) {
      const activeDraft = drafts.find((d) => d.id === resumeId);
      if (activeDraft) {
        setFormData({
          ...activeDraft,
          features: activeDraft.features || [],
          images: activeDraft.images || [],
          blockedDates: activeDraft.blockedDates || [],
        });
        setDraftId(activeDraft.id);
        setCurrentStep(activeDraft.step);
        setMaxVisitedStep(activeDraft.step);
      }
    } else if (!draftId) {
      // Auto assign a new draft ID for tracking
      setDraftId(`d-${Math.random().toString(36).substring(2, 9)}`);
    }
  }, [resumeId, drafts, draftId]);

  const updateFormData = (updates: Partial<ListingItem & DraftListing>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNextStep = () => {
    const next = currentStep + 1;
    setCurrentStep(next);
    if (next > maxVisitedStep) {
      setMaxVisitedStep(next);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleStepJump = (stepNumber: number) => {
    setCurrentStep(stepNumber);
  };

  // Local Storage save draft utility
  const handleSaveDraftClick = () => {
    const draftItem: DraftListing = {
      id: draftId,
      step: currentStep,
      category: formData.category,
      title: formData.title,
      brand: formData.brand,
      modelNumber: formData.modelNumber,
      condition: formData.condition,
      description: formData.description,
      features: formData.features,
      images: formData.images,
      pricePerDay: formData.pricePerDay,
      weeklyPrice: formData.weeklyPrice,
      monthlyPrice: formData.monthlyPrice,
      securityDeposit: formData.securityDeposit,
      blockedDates: formData.blockedDates,
      minRental: formData.minRental,
      maxRental: formData.maxRental,
      deliveryAvailable: formData.deliveryAvailable,
      installationAvailable: formData.installationAvailable,
      lastUpdated: new Date().toISOString(),
    };

    saveDraft(draftItem);
    toast.success('Listing progress saved as Draft!', {
      description: 'You can resume this listing anytime from your dashboard.'
    });
    router.push('/business/inventory');
  };

  // Publish Listing
  const handlePublishListing = () => {
    // Generate new listing
    const listingId = `l-${Math.random().toString(36).substring(2, 9)}`;
    const finalItem: ListingItem = {
      id: listingId,
      title: formData.title || 'LG 1.5 Ton AC',
      category: formData.category || 'Air Conditioner',
      pricePerDay: formData.pricePerDay || '₹250',
      securityDeposit: formData.securityDeposit || '₹2000',
      isAvailable: true,
      image: formData.images && formData.images.length > 0 ? formData.images[0] : '/refrigerator_appliance.png',
      views: 0,
      requestsCount: 0,
      description: formData.description,
      brand: formData.brand,
      modelNumber: formData.modelNumber,
      condition: formData.condition,
      features: formData.features,
      weeklyPrice: formData.weeklyPrice,
      monthlyPrice: formData.monthlyPrice,
      minRental: formData.minRental,
      maxRental: formData.maxRental,
      deliveryAvailable: formData.deliveryAvailable,
      installationAvailable: formData.installationAvailable,
      blockedDates: formData.blockedDates,
      location: 'Lucknow',
      createdAt: new Date().toISOString(),
    };

    addListing(finalItem);

    // Remove draft if it was saved
    if (draftId) {
      deleteDraft(draftId);
    }

    setNewListingId(listingId);
    setIsPublished(true);
    toast.success('Congratulations! Listing is now active!');
  };

  const handleResetWizard = () => {
    setFormData({
      category: '',
      title: '',
      brand: '',
      modelNumber: '',
      condition: 'Good',
      description: '',
      features: [],
      images: [],
      pricePerDay: '',
      weeklyPrice: '',
      monthlyPrice: '',
      securityDeposit: '',
      blockedDates: [],
      minRental: 2,
      maxRental: 30,
      deliveryAvailable: true,
      installationAvailable: false,
    });
    setDraftId(`d-${Math.random().toString(36).substring(2, 9)}`);
    setCurrentStep(1);
    setMaxVisitedStep(1);
    setIsPublished(false);
    setNewListingId('');
  };

  // Render published success checklist
  if (isPublished) {
    return (
      <PublishSuccess
        listingId={newListingId}
        onReset={handleResetWizard}
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl">
      
      {/* 1. Header with Breadcrumbs */}
      <div className="flex flex-col gap-2">
        <Link
          href="/business/dashboard"
          className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit select-none"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Dashboard</span>
        </Link>
        
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white">
              List Your Appliance
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-450 mt-0.5 leading-relaxed">
              Expand your active inventory catalog and publish rental appliances for verified customers.
            </p>
          </div>
          
          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:bg-blue-950/20 dark:text-blue-400 px-3 py-1.5 rounded-full border border-blue-100/50 dark:border-blue-950/30">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-blue-500" />
            Enterprise Hub Mode
          </span>
        </div>
      </div>

      {/* 2. Listing Progress Stepper */}
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xs">
        <ListingStepper
          currentStep={currentStep}
          steps={STEPS}
          maxVisitedStep={maxVisitedStep}
          onStepClick={handleStepJump}
        />
      </div>

      {/* 3. Steps Wizard Container Panel */}
      <div className="rounded-[2rem] border border-gray-150 p-6 sm:p-8 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-md">
        
        {/* Step Title Header */}
        <div className="mb-6 pb-4 border-b border-gray-100 dark:border-gray-850">
          <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest leading-none">
            Timeline Step {currentStep} of 5
          </span>
          <h2 className="text-lg font-black tracking-tight text-gray-905 dark:text-white mt-1">
            {STEPS[currentStep - 1].description}
          </h2>
        </div>

        {/* Dynamic form mounting layout */}
        {currentStep === 1 && (
          <ApplianceDetailsForm
            data={formData}
            onChange={updateFormData}
            onNext={handleNextStep}
            onSaveDraft={handleSaveDraftClick}
          />
        )}

        {currentStep === 2 && (
          <PhotoUploader
            category={formData.category || 'Air Conditioner'}
            images={formData.images || []}
            onChange={(imgs) => updateFormData({ images: imgs })}
            onNext={handleNextStep}
            onPrev={handlePrevStep}
            onSaveDraft={handleSaveDraftClick}
          />
        )}

        {currentStep === 3 && (
          <PricingSection
            category={formData.category || 'Air Conditioner'}
            condition={formData.condition || 'Good'}
            data={formData}
            onChange={updateFormData}
            onNext={handleNextStep}
            onPrev={handlePrevStep}
            onSaveDraft={handleSaveDraftClick}
          />
        )}

        {currentStep === 4 && (
          <AvailabilityCalendar
            data={formData}
            onChange={updateFormData}
            onNext={handleNextStep}
            onPrev={handlePrevStep}
            onSaveDraft={handleSaveDraftClick}
          />
        )}

        {currentStep === 5 && (
          <ReviewPreview
            formData={formData}
            onPublish={handlePublishListing}
            onPrev={handlePrevStep}
            onSaveDraft={handleSaveDraftClick}
          />
        )}

      </div>

    </div>
  );
}

import DashboardGating from '@/components/dashboard/DashboardGating';

export default function BusinessAddAppliancePage() {
  return (
    <DashboardGating allowedType="business">
      <Suspense fallback={
        <div className="text-center py-20 text-gray-500 animate-pulse">
          Loading listing form wizard...
        </div>
      }>
        <AddApplianceWizard />
      </Suspense>
    </DashboardGating>
  );
}
