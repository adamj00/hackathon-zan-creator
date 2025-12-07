// Types for Accident Explanation forms

export type AddressForm = {
  street?: string;
  buildingNumber?: string;
  apartmentNumber?: string;
  postalCode?: string;
  city?: string;
  country?: string;
};

export type MachineDataForm = {
  name: string;
  type: string;
  productionDate?: string; // date
  workingProperly?: boolean;
  usedAccordingToManual?: boolean;
  hasCertificate?: boolean;
  registeredAsFixedAsset?: boolean;
  usageDescription?: string;
};

export type WorkAndCourseExplanationForm = {
  activitiesBeforeAccident: string;
  sequenceOfEvents: string;
  circumstancesDescription: string;
  causeDescription: string;
  usedMachine: boolean;
  machine?: MachineDataForm;
  usedProtectiveMeasures: boolean;
  protectiveMeasures?: string;
  protectiveMeasuresFunctional?: boolean;
};

export type OrganizationAndBhpExplanationForm = {
  usedBelaying: boolean;
  jobCanBeDoneAlone: boolean;
  jobShouldBeDoneByTwoPeople?: boolean;
  bhpFollowed: boolean;
  bhpViolationsDescription?: string;
  hasProfessionalPreparation: boolean;
  professionalPreparationDescription?: string;
  tookBhpTraining: boolean;
  hasRiskAssessment: boolean;
  riskReductionMeasures?: string;
};

export type AuthorityType = 'POLICE' | 'PROSECUTOR' | 'LABOUR_INSPECTION' | 'OTHER';
export type ProceedingStatus = 'IN_PROGRESS' | 'CLOSED' | 'DISCONTINUED' | 'UNKNOWN';

export type AuthorityProceedingForm = {
  authorityType: AuthorityType;
  authorityName: string;
  authorityAddress: AddressForm;
  caseNumber?: string;
  status: ProceedingStatus;
};

export type StateAndAuthoritiesExplanationForm = {
  wasIntoxicated: boolean;
  wasUnderInfluence: boolean;
  wasTested: boolean;
  whoTested?: string;
  authoritiesInvolved: boolean;
  authorityProceedings?: Array<AuthorityProceedingForm>;
};

export type MedicalAndSickLeaveExplanationForm = {
  medicalHelpProvided: boolean;
  facilityName?: string;
  facilityAddress?: string;
  hospitalizationPeriod?: string;
  hospitalizationPlace?: string;
  diagnosedInjury?: string;
  incapacityPeriod?: string;
  wasOnSickLeaveThatDay: boolean;
};

export type AccidentExplanationView = {
  workAndCourse?: WorkAndCourseExplanationForm;
  organizationAndBhp?: OrganizationAndBhpExplanationForm;
  stateAndAuthorities?: StateAndAuthoritiesExplanationForm;
  medicalAndSickLeave?: MedicalAndSickLeaveExplanationForm;
};
