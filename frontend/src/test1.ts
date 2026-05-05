rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profiles: only the owner can see/edit their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Loan requests: users can only create/read their own entries
    match /loanRequests/{requestId} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
