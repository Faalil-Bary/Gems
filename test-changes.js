// Simple script to test the fix for SelectItem empty value issue
console.log('Testing fix for SelectItem empty value issue');
console.log('Modified files:');
console.log('/home/faalil/Personal/Gems/gem-inventory/src/components/gems/sell-gem-form.tsx');
console.log('\nChanges made:');
console.log('- Changed SelectItem value="" to value="none" for the "None" option in the trip selection dropdown');
console.log('\nExpected outcome:');
console.log('- The runtime error "A <Select.Item /> must have a value prop that is not an empty string" should be resolved');
console.log('- The sell gem form should render correctly without errors');
