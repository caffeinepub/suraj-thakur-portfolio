import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";



actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    phone : Text;
    timestamp : Time.Time;
  };

  let messagesMap = Map.empty<Text, ContactMessage>();

  // Submit contact form
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text, phone : Text) : async () {
    if ((name.size() == 0) or (email.size() == 0) or (message.size() == 0)) {
      Runtime.trap("Name, email, and message cannot be empty");
    };

    let newMessage : ContactMessage = {
      name;
      email;
      message;
      phone = phone;
      timestamp = Time.now();
    };

    messagesMap.add(message, newMessage);
  };

  // Retrieve all contact form submissions
  public query ({ caller }) func getAllMessages() : async [ContactMessage] {
    messagesMap.values().toArray();
  };
};
