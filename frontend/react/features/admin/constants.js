export const ISSUE_TEMPLATES = [
  {
    key: 'illegible',
    title: 'Illegible License Scan',
    desc: 'Image is blurred, dark, cut off, or low resolution',
    text: "Driver's license scan is blurred, cropped, or illegible. Please upload a clear, high-resolution photo or PDF scan (front and back visible).",
  },
  {
    key: 'expired',
    title: 'Expired License',
    desc: 'The license expiration date has already passed',
    text: "The driver's license expiration date provided has passed. Please upload your renewed valid driver's license to proceed.",
  },
  {
    key: 'mismatch',
    title: 'Identity Mismatch',
    desc: 'Account name differs from the official license',
    text: "The legal name on your customer account does not match the driver's license credentials provided. Please correct your profile name or provide matching credentials.",
  },
  {
    key: 'address',
    title: 'Address Verification',
    desc: 'Residential address is invalid or missing',
    text: 'Please provide a complete residential address in your driver profile before the reservation can be approved.',
  },
];
