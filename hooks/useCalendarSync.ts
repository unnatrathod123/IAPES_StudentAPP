// // hooks/useCalendarSync.ts
// import * as Calendar from 'expo-calendar';
// import { Platform } from 'react-native';

// export const useCalendarSync = () => {
//     const requestPermissions = async () => {
//         const { status } = await Calendar.requestCalendarPermissionsAsync();
//         return status === 'granted';
//     };

//     const syncEventToDevice = async (eventData: { title: string; startDate: Date; endDate: Date; notes: string }) => {
//         const hasPermission = await requestPermissions();
//         if (!hasPermission) return null;

//         let defaultCalendarId: string;

//         if (Platform.OS === 'ios') {
//             const defaultCalendar = await Calendar.getDefaultCalendarAsync();
//             defaultCalendarId = defaultCalendar.id;
//         } else {
//             const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
//             const primaryCalendar = calendars.find(cal => cal.isPrimary) || calendars[0];
//             defaultCalendarId = primaryCalendar.id;
//         }

//         try {
//             const eventId = await Calendar.createEventAsync(defaultCalendarId, {
//                 title: eventData.title,
//                 startDate: eventData.startDate,
//                 endDate: eventData.endDate,
//                 notes: eventData.notes,
//                 timeZone: 'GMT+5:30', // Aligned with IST operations
//             });
//             return eventId;
//         } catch (error) {
//             console.error("Failed syncing event to device calendar: ", error);
//         }
//     };

//     return { syncEventToDevice };
// };