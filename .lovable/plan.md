

## Plan: Add Country Code Selector to Phone Input

Add a dropdown prefix selector next to the phone input field, defaulting to PH (+63), with a curated list of common country codes.

### Changes

**File: `src/components/ContactSection.tsx`**

1. Add a `countryCode` state (default `"+63"`) and a country codes array:
   ```typescript
   const countryCodes = [
     { code: "+63", label: "PH +63" },
     { code: "+1", label: "US +1" },
     { code: "+44", label: "UK +44" },
     { code: "+61", label: "AU +61" },
     { code: "+65", label: "SG +65" },
     { code: "+81", label: "JP +81" },
     { code: "+82", label: "KR +82" },
     { code: "+91", label: "IN +91" },
     { code: "+971", label: "AE +971" },
     { code: "+49", label: "DE +49" },
   ];
   ```

2. Replace the phone `<input>` with a flex row containing:
   - A styled `<select>` for the country code (narrow, matching input height/style)
   - The existing phone number `<input>` (without needing to type the country code)

3. On form submit, concatenate `countryCode + phone` before sending to the edge function.

4. Update phone validation to validate only the local number (without the country code prefix).

The styling will match the existing dark input theme (bg-background, border-border, rounded-lg, text-sm).

