/**
 * Automatically emails new booking clients a reminder to complete the
 * client registration form (consent + health intake), shortly after
 * they book an appointment.
 *
 * SAFETY — READ BEFORE RUNNING:
 * This scans one calendar for events with guests and emails those guests.
 * Set CALENDAR_ID below to the calendar your Appointment Schedule actually
 * books into. If that is the SAME calendar you use for personal events,
 * this script could also email guests on unrelated personal events (e.g.
 * a family gathering you invited people to). To avoid that:
 *   - Ideally, use a separate calendar dedicated to client bookings, or
 *   - Set REQUIRE_KEYWORD below to a word/phrase that appears in every
 *     booking event's title (check a few existing booking events in your
 *     calendar to see what Google names them), so only matching events
 *     trigger an email.
 *
 * HOW TO FIND YOUR CALENDAR ID:
 * Google Calendar -> gear icon -> Settings -> (pick the calendar on the
 * left) -> scroll to "Integrate calendar" -> copy the "Calendar ID" value.
 * Your primary calendar's ID is just your Gmail address.
 *
 * HOW TO SET UP:
 * 1. Go to https://script.google.com/ signed in as the account that owns
 *    the booking calendar -> New project -> paste this entire file in.
 * 2. Edit CALENDAR_ID below (and REQUIRE_KEYWORD if you want the extra
 *    safety filter).
 * 3. In the function dropdown at the top, choose "installTrigger", then
 *    click Run (▷). Authorize when asked (same one-time authorization
 *    flow as any script you write yourself).
 * 4. Done — checkForNewBookings now runs automatically every 15 minutes
 *    and emails the registration link to any new booking's guest.
 *
 * To stop it later: run `removeTrigger` once.
 */

var CALENDAR_ID = 'primary'; // <-- change this if bookings go to a different calendar
var REQUIRE_KEYWORD = '';    // <-- optional: only process events whose title contains this text
var REGISTRATION_FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSfXwnoH4WKEqLt-Yzx-JFwOwbOhqYhwx0Lfdl6ShW655YLC1g/viewform';
var MAX_REMEMBERED_EVENTS = 500;

function installTrigger() {
  // Remove any existing trigger for this function first so re-running
  // this doesn't create duplicates.
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'checkForNewBookings') {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger('checkForNewBookings')
    .timeBased()
    .everyMinutes(15)
    .create();
  Logger.log('Trigger installed — checkForNewBookings will run every 15 minutes.');
}

function removeTrigger() {
  var removed = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'checkForNewBookings') {
      ScriptApp.deleteTrigger(t);
      removed++;
    }
  });
  Logger.log('Removed ' + removed + ' trigger(s).');
}

function checkForNewBookings() {
  var props = PropertiesService.getScriptProperties();
  var notified = (props.getProperty('notifiedEventIds') || '')
    .split(',')
    .filter(function (id) { return id; });
  var notifiedSet = {};
  notified.forEach(function (id) { notifiedSet[id] = true; });

  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) {
    Logger.log('Could not find calendar with ID: ' + CALENDAR_ID);
    return;
  }

  var now = new Date();
  var rangeStart = new Date(now.getTime() - 24 * 60 * 60 * 1000); // 24h back
  var rangeEnd = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000); // 180 days ahead
  var events = calendar.getEvents(rangeStart, rangeEnd);

  var newlyNotified = [];

  events.forEach(function (event) {
    var id = event.getId();
    if (notifiedSet[id]) return;

    if (REQUIRE_KEYWORD && event.getTitle().indexOf(REQUIRE_KEYWORD) === -1) {
      return;
    }

    var guests = event.getGuestList();
    if (guests.length === 0) return;

    var sentToAny = false;
    guests.forEach(function (guest) {
      var email = guest.getEmail();
      if (!email) return;
      try {
        GmailApp.sendEmail(
          email,
          'Please complete your registration before your visit — Kyla Mary Massage',
          'Hi,\n\n' +
          'Thank you for booking your massage session! Before your visit, please ' +
          'take a few minutes to complete your client registration — it covers ' +
          'your consent for treatment and a brief health history:\n\n' +
          REGISTRATION_FORM_LINK +
          '\n\nSee you soon!\nKyla Mary Massage'
        );
        sentToAny = true;
      } catch (e) {
        Logger.log('Failed to email ' + email + ': ' + e);
      }
    });

    if (sentToAny) newlyNotified.push(id);
  });

  if (newlyNotified.length > 0) {
    var updated = notified.concat(newlyNotified);
    if (updated.length > MAX_REMEMBERED_EVENTS) {
      updated = updated.slice(updated.length - MAX_REMEMBERED_EVENTS);
    }
    props.setProperty('notifiedEventIds', updated.join(','));
    Logger.log('Sent registration reminder for ' + newlyNotified.length + ' new booking(s).');
  } else {
    Logger.log('No new bookings found.');
  }
}
