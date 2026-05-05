service cloud.firestore {
  match /databases/{database}/documents {
    // Match any document in the 'loanRequests' collection
    match /loanRequests/{requestId} {
      // Allow read/write only if the user is logged in AND their UID matches the document's userId
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      
      // Allow creation if the user is logged in and they are setting themselves as the owner
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
    
    // Rules for your users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}