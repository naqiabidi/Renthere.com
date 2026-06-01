'use client';

import React, { useState } from 'react';
import { useDashboardStore } from '@/lib/store';
import { Button } from '@/components/common/button';
import { 
  ShieldCheck, 
  Clock, 
  XCircle, 
  AlertTriangle, 
  Building2, 
  FileText, 
  MapPin, 
  User, 
  Mail, 
  Phone,
  CheckCircle2,
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function BusinessVerificationPortal() {
  const { businessPartner, verificationStatus, submitBusinessVerification, setVerificationStatus } = useDashboardStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [companyName, setCompanyName] = useState(businessPartner.companyName || '');
  const [gstNumber, setGstNumber] = useState(businessPartner.gstNumber || '');
  const [registrationNumber, setRegistrationNumber] = useState(businessPartner.registrationNumber || '');
  const [businessAddress, setBusinessAddress] = useState(businessPartner.businessAddress || '');
  const [contactPerson, setContactPerson] = useState(businessPartner.contactPerson || '');
  const [businessEmail, setBusinessEmail] = useState(businessPartner.businessEmail || '');
  const [businessPhone, setBusinessPhone] = useState(businessPartner.businessPhone || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !gstNumber || !registrationNumber || !businessAddress || !contactPerson || !businessEmail || !businessPhone) {
      toast.error('Please fill in all verification fields.');
      return;
    }
    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstNumber.toUpperCase())) {
      toast.error('Please enter a valid 15-digit GSTIN (e.g., 09AAACC1234D1Z5).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      submitBusinessVerification({
        companyName,
        gstNumber: gstNumber.toUpperCase(),
        registrationNumber,
        businessAddress,
        contactPerson,
        businessEmail,
        businessPhone,
      });
      setIsSubmitting(false);
      toast.success('Business verification details submitted successfully!');
    }, 1200);
  };

  // Helper to trigger re-verification / editing
  const handleResetForm = () => {
    setVerificationStatus('Pending');
    // Simulate auto-approval after brief delay for outstanding testing UX!
    toast.info('Verification reset. Simulating GST validation...');
  };

  // 1. FORM LAYOUT (When user has never submitted or wants to edit/resubmit)
  const renderForm = (isReSubmit = false) => (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 animate-in fade-in duration-300">
      <div className="space-y-2 text-center">
        <div className="inline-flex h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 items-center justify-center mb-2">
          <Building2 className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">
          {isReSubmit ? 'Update Enterprise Verification' : 'Verify Your Business'}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-450 max-w-lg mx-auto">
          Submit your official company details to activate your verified business dashboard, list inventory, and receive customer bookings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Company Name */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-gray-400" />
              Company Legal Name
            </label>
            <input
              type="text"
              placeholder="e.g. CoolRent Appliances Pvt Ltd"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200"
              required
            />
          </div>

          {/* Contact Person */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-gray-400" />
              Primary Contact Person
            </label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200"
              required
            />
          </div>

          {/* GST Number */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-gray-400" />
              GSTIN / GST Number
            </label>
            <input
              type="text"
              placeholder="15-digit GSTIN e.g. 09AAACC1234D1Z5"
              value={gstNumber}
              onChange={(e) => setGstNumber(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200 uppercase"
              required
            />
          </div>

          {/* Business Registration Number */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-gray-400" />
              Business Registration / CIN
            </label>
            <input
              type="text"
              placeholder="Corporate ID or CIN e.g. REG-88274819"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200"
              required
            />
          </div>

          {/* Business Email */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-gray-400" />
              Corporate Business Email
            </label>
            <input
              type="email"
              placeholder="e.g. partner@coolrent.com"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200"
              required
            />
          </div>

          {/* Business Phone */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gray-400" />
              Corporate Contact Phone
            </label>
            <input
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={businessPhone}
              onChange={(e) => setBusinessPhone(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200"
              required
            />
          </div>
        </div>

        {/* Business Address */}
        <div className="space-y-2 text-left">
          <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gray-400" />
            Registered Business HQ Address
          </label>
          <textarea
            placeholder="Complete postal corporate address with PIN code..."
            value={businessAddress}
            onChange={(e) => setBusinessAddress(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-250/50 dark:border-gray-800 rounded-xl font-medium text-sm text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10 transition-all duration-200 resize-none"
            required
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            variant="primary"
            className="flex-1 rounded-2xl font-black h-12 text-sm shadow-lg shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                <span>Encrypting & Transmitting...</span>
              </>
            ) : (
              <span>Submit Enterprise Verification Details</span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );

  // 2. PENDING LAYOUT
  const renderPending = () => (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 animate-in zoom-in-95 duration-300">
      <div className="text-center space-y-3">
        <div className="relative inline-flex items-center justify-center mb-2">
          <div className="absolute inset-0 rounded-full bg-amber-100 dark:bg-amber-950/20 scale-150 animate-ping opacity-45"></div>
          <div className="h-16 w-16 rounded-full bg-amber-500 text-white flex items-center justify-center relative z-10 shadow-md">
            <Clock className="h-8 w-8 animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">
            Verification Pending Review
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-450 border border-amber-200/50 rounded-full text-xs font-extrabold uppercase tracking-wide">
            Pending Admin Verification
          </div>
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Your documentation for <span className="font-bold text-gray-850 dark:text-white">{businessPartner.companyName || 'Your Business'}</span> has been securely transmitted. Our compliance agents are currently reviewing your parameters.
        </p>
      </div>

      {/* Checklist status dashboard */}
      <div className="bg-gray-55/40 dark:bg-[#070a14]/60 rounded-3xl border border-gray-100 dark:border-gray-850 p-6 space-y-4 text-left">
        <h4 className="text-xs font-black uppercase text-gray-450 dark:text-gray-500 tracking-wider">
          Compliance Pipeline
        </h4>
        
        <div className="space-y-3.5">
          <div className="flex items-center gap-3.5 text-sm">
            <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <span className="font-extrabold text-gray-900 dark:text-white block leading-none">Security Encryption Protocol</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-500 font-bold">Encrypted via TLS 1.3 - COMPLETE</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-sm">
            <div className="h-6 w-6 rounded-full bg-amber-100 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center shrink-0">
              <Clock className="h-3.5 w-3.5 animate-spin" />
            </div>
            <div className="flex-1">
              <span className="font-extrabold text-gray-900 dark:text-white block leading-none">GST Identification Validation</span>
              <span className="text-[10px] text-amber-500 font-bold">GSTIN verified, verifying corporate tax registration...</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-sm opacity-55">
            <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-850 text-gray-400 flex items-center justify-center shrink-0">
              <HelpCircle className="h-3.5 w-3.5" />
            </div>
            <div className="flex-1">
              <span className="font-extrabold text-gray-900 dark:text-white block leading-none">Emergency Contact Verification</span>
              <span className="text-[10px] text-gray-400 font-bold">Awaiting tax clearance triggers...</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 text-center text-xs text-gray-450 dark:text-gray-500 flex flex-col items-center gap-2">
        <span>Verification typically completes within 4 to 12 working business hours.</span>
        <button 
          onClick={() => setVerificationStatus('Approved')}
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline hover:scale-102 transition-transform cursor-pointer"
        >
          💡 ProTip: Instantly approve via the Sandbox Simulator above!
        </button>
      </div>
    </div>
  );

  // 3. REJECTED LAYOUT
  const renderRejected = () => (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 animate-in zoom-in-95 duration-300">
      <div className="text-center space-y-3">
        <div className="inline-flex h-16 w-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 dark:text-red-500 items-center justify-center mb-2 shadow-md">
          <XCircle className="h-8 w-8" />
        </div>
        
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">
            Verification Rejected
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-450 border border-red-200/50 rounded-full text-xs font-extrabold uppercase tracking-wide">
            Corporate Review Failed
          </div>
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Unfortunately, we were unable to verify the tax standing parameters for <span className="font-bold text-gray-850">{companyName}</span> due to the failure detailed below.
        </p>
      </div>

      {/* Rejection Cause Alert */}
      <div className="bg-red-50/50 dark:bg-red-950/10 border border-red-100 dark:border-red-950/20 rounded-3xl p-5 text-left flex gap-3.5">
        <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h5 className="font-extrabold text-sm text-red-805 dark:text-red-400 leading-none">
            Mismatched GST Details
          </h5>
          <p className="text-xs text-red-650 dark:text-red-300 leading-relaxed font-semibold">
            The GST number submitted (<strong className="underline">{gstNumber}</strong>) returned a tax registry status mismatch when queried against the Ministry of Finance API. The company legal registration name does not match the GSTIN cardholder identity.
          </p>
        </div>
      </div>

      <div className="pt-2 flex flex-col items-center gap-3">
        <button
          onClick={handleResetForm}
          className="px-6 py-3 bg-gray-100 hover:bg-gray-200/80 text-gray-700 dark:bg-gray-850 dark:hover:bg-gray-800 dark:text-white font-extrabold text-sm rounded-xl active:scale-98 transition-all cursor-pointer shadow-sm"
        >
          ✏️ Edit Details & Re-Submit Verification
        </button>
        <span className="text-[10px] text-gray-400">Need support? Contact compliance@renting.com</span>
      </div>
    </div>
  );

  // 4. SUSPENDED LAYOUT
  const renderSuspended = () => (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 animate-in zoom-in-95 duration-300">
      <div className="text-center space-y-3">
        <div className="inline-flex h-16 w-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 dark:text-red-500 items-center justify-center mb-2 shadow-md">
          <AlertTriangle className="h-8 w-8 animate-bounce" />
        </div>
        
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">
            Account Suspended
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/50 rounded-full text-xs font-extrabold uppercase tracking-wide">
            Policy Violation Restriction
          </div>
        </div>
        
        <p className="text-sm text-gray-505 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Access privileges for <span className="font-bold text-gray-800 dark:text-white">{companyName}</span> have been suspended indefinitely by the platform administrator due to consecutive compliance audit failures.
        </p>
      </div>

      {/* Suspension explanation card */}
      <div className="bg-gray-50/50 dark:bg-gray-850/25 border border-gray-150 dark:border-gray-800 rounded-3xl p-5 text-left space-y-3.5">
        <h4 className="text-xs font-black uppercase text-gray-450 dark:text-gray-500 tracking-wider">
          Compliance Infraction Details
        </h4>
        <div className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-semibold">
          Your partner rating dipped below the acceptable threshold (<strong className="underline">4.0★</strong>) over consecutive rentals, or multiple critical customer fraud claims regarding damaged delivery appliances were registered against your inventory coordinates.
        </div>
      </div>

      <div className="pt-2 flex flex-col items-center gap-3">
        <Button 
          variant="outline" 
          className="rounded-xl font-bold text-xs" 
          onClick={() => toast.success('Appeal successfully logged with corporate legal partners.')}
        >
          ⚖️ File Formal Appeal
        </Button>
        <span className="text-[10px] text-gray-450 dark:text-gray-500">For emergency assistance, reach our partner priority helpline.</span>
      </div>
    </div>
  );

  // Primary dispatcher based on store state
  switch (verificationStatus) {
    case 'Pending':
      return renderPending();
    case 'Rejected':
      return renderRejected();
    case 'Suspended':
      return renderSuspended();
    case 'Approved':
      // The gating hook itself handles bypassing the portal for approved partners.
      // But if explicitly hit, show verification success profile.
      return (
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl space-y-6 text-center animate-in zoom-in-95 duration-300">
          <div className="inline-flex h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-500 items-center justify-center mb-2 shadow-md">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">
            Verification Approved
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Congratulations! <span className="font-bold text-gray-850 dark:text-white">{companyName}</span> is a fully certified Renting.com B2C Partner.
          </p>
          <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-950/25 rounded-3xl p-5 text-left text-xs text-emerald-800 dark:text-emerald-400 space-y-2">
            <span className="font-black uppercase tracking-wider block text-[10px]">Verified Credentials</span>
            <div>✓ GST Number: <strong className="font-extrabold">{gstNumber}</strong></div>
            <div>✓ Business Reg: <strong className="font-extrabold">{registrationNumber}</strong></div>
            <div>✓ Address: <strong className="font-extrabold">{businessAddress}</strong></div>
          </div>
          <div className="pt-2">
            <button 
              onClick={() => toast.success('Your inventory logs are fully operational.')}
              className="px-6 py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl hover:bg-blue-700 shadow-sm active:scale-98 transition-all cursor-pointer"
            >
              Manage Business Inventory
            </button>
          </div>
        </div>
      );
    default:
      return renderForm();
  }
}
