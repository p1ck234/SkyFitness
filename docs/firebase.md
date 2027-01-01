# Firebase data model (development reference)

The original app uses three Firestore collections. The following shape was inferred from the current source, not exported from any live database.

- `courses/{documentId}` — public course records. Each has a numeric `id`, `name`, `img` and `imgMobile` (Cloud Storage object paths), `days`, `range`, `good_for_you`, `directions`, `description`, `users` (array of enrolled UIDs), and `workouts` (array).
- `users/{uid}` — account profile (`username`, `email`, `createdAt`). The app writes this on registration.
- `dataUsers/{uid}` — personal progress (`courses_progress` array). The app creates and modifies progress during enrollment and workout activity.

Example `courses` document data (use a unique numeric `id`; upload suitable course images and replace placeholders before use):

```json
{
  "id": 1,
  "name": "Example course",
  "img": "courses/example-desktop.png",
  "imgMobile": "courses/example-mobile.png",
  "days": 1,
  "range": "10–15",
  "good_for_you": ["Example benefit"],
  "directions": ["Example direction"],
  "description": ["Example description"],
  "users": [],
  "workouts": [
    {
      "id": 1,
      "name": "Example workout",
      "url": "REPLACE_WITH_AUTHORIZED_VIDEO_URL",
      "url_desc": "Example workout description",
      "exercise": [{ "id": 1, "name": "Example exercise", "count": 5 }]
    }
  ]
}
```

This is illustrative data, not a medical or fitness recommendation. Do not upload course images or videos without the appropriate rights.

## Security and production limitations

- Use a separate development Firebase project. Never enable broad public writes or blanket read/write access just to make the app work.
- Limit `users/{uid}` and `dataUsers/{uid}` to their authenticated owner. Review all allowed fields and validate requests in Firestore rules.
- Courses are read by unauthenticated visitors; the current client also directly modifies the shared course `users` array when enrolling/unenrolling. This model needs careful validation and should be migrated to per-user enrollment documents or a trusted operation before unrestricted production deployment. Do not expose other users' personal data in public course documents.
- Keep Storage uploads restricted; permit only approved course images to be read as necessary.
- Test authentication, enrollment, concurrent updates, course removal and progress persistence with a dedicated test database before deploying. This repository does not provision Firebase or deploy security rules automatically.
