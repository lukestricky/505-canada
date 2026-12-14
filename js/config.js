// Paste these two values from Supabase -> Project Settings -> API.
// The anon key is public by design; row-level security protects the data.
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';
export const SEASON = new Date().getFullYear();
// Published CSV of the Google Sheet that holds the regatta schedule.
export const SCHEDULE_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ4MDLZ-7aY7deOkLrSUaeDcNfd2O9zXhmQHDthFddgRFdSfcG_OuxXgmrXoBe9lQ/pub?gid=1030349571&single=true&output=csv';
// Google Sheets edit link shown to admins. Leave empty to hide the button.
export const SCHEDULE_EDIT_URL = '';
