export const INITIAL_FORM_STATE = {
  injuredPerson: {
    firstName: '', 
    lastName: '', 
    pesel: '', 
    dateOfBirth: '', 
    placeOfBirth: '', 
    phoneNumber: '',
    identityDocument: { 
      type: 'ID_CARD', 
      series: '', 
      number: '' 
    },
    residenceAddress: {},
    lastPolishAddressSameAsResidenceAddress: false,
    lastPolishAddress: {},
    correspondenceAddressSameAsResidenceAddress: false,
    correspondenceAddress: { type: 'STANDARD', standardAddress: {} }
  },
  businessInfo: {
    businessName: '', 
    nip: '', 
    regon: '', 
    businessAddress: {}, 
    pkdCode: ''
  },
  reporter: {
    firstName: '', 
    lastName: '', 
    pesel: '', 
    dateOfBirth: '',
    phoneNumber: '',
    identityDocument: { 
      type: 'ID_CARD', 
      series: '', 
      number: '' 
    },
    isInjuredPerson: false,
    residenceAddress: {},
    lastPolishAddress: {},
    correspondenceAddress: { type: 'STANDARD', standardAddress: {} }
  },
  accidentDetails: {
    accidentDate: '', 
    accidentTime: '', 
    placeDescription: '',
    plannedWorkStartTime: '', 
    plannedWorkEndTime: '',
    injuriesDescription: '', 
    circumstancesDescription: '', 
    causeDescription: '',
    medicalHelp: { 
      provided: false, 
      facilityName: '', 
      facilityAddress: {} 
    },
    machineInvolved: false
  },
  machine: {
    name: '',
    type: '',
    productionDate: '',
    workingProperly: true,
    usedAccordingToManual: true,
    hasCertificate: true,
    registeredAsFixedAsset: false,
    usageDescription: ''
  },
  proceeding: {
    initiated: false,
    authorityType: 'POLICE',
    authorityName: '',
    authorityAddress: {},
    caseNumber: '',
    status: 'IN_PROGRESS'
  },
  witnesses: []
};
