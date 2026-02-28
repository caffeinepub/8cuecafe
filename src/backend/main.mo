import Time "mo:core/Time";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types
  type MenuItem = {
    id : Text;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
  };

  type Order = {
    orderId : Text;
    userPrincipal : Text;
    customerName : Text;
    email : Text;
    itemNames : [Text];
    itemPrices : [Nat];
    itemQtys : [Nat];
    totalAmount : Nat;
    branch : Text;
    timestamp : Int;
  };

  type ContactMsg = {
    id : Text;
    name : Text;
    email : Text;
    message : Text;
  };

  module ContactMsg {
    public func compare(msg1 : ContactMsg, msg2 : ContactMsg) : Order.Order {
      msg1.name.compare(msg2.name);
    };
  };

  public type OrderInput = {
    customerName : Text;
    email : Text;
    itemNames : [Text];
    itemPrices : [Nat];
    itemQtys : [Nat];
    totalAmount : Nat;
    branch : Text;
  };

  public type ContactInput = {
    name : Text;
    email : Text;
    message : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  // State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let menuItems = Map.empty<Text, MenuItem>();
  let orders = Map.empty<Text, Order>();
  let contactMsgs = Map.empty<Text, ContactMsg>();
  let newsletters = Map.empty<Text, Bool>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var initialized = false;

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Helper function to initialize menu if empty (one-time initialization)
  private func initializeMenu() {
    if (not initialized) {
      let seedData : [MenuItem] = [
        {
          id = "1";
          name = "Espresso";
          category = "Hot Coffee";
          price = 3_00;
          description = "Strong black coffee shot";
        },
        {
          id = "2";
          name = "Iced Latte";
          category = "Cold Coffee";
          price = 4_50;
          description = "Fresh brewed espresso with milk over ice";
        },
        {
          id = "3";
          name = "Green Tea";
          category = "Tea";
          price = 2_75;
          description = "Hot organic green tea";
        },
        {
          id = "4";
          name = "Muffin";
          category = "Snacks";
          price = 2_00;
          description = "Fresh baked blueberry muffin";
        },
        {
          id = "5";
          name = "Cheesecake";
          category = "Desserts";
          price = 4_00;
          description = "Classic rich cheesecake slice";
        },
      ];
      for (item in seedData.values()) {
        menuItems.add(item.id, item);
      };
      initialized := true;
    };
  };

  // Initialize on first deployment
  initializeMenu();

  // Get all menu items
  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  // Place a new order (authenticated users only)
  public shared ({ caller }) func placeOrder(input : OrderInput) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };
    let orderId = Time.now().toText();
    let newOrder = {
      orderId;
      userPrincipal = caller.toText();
      customerName = input.customerName;
      email = input.email;
      itemNames = input.itemNames;
      itemPrices = input.itemPrices;
      itemQtys = input.itemQtys;
      totalAmount = input.totalAmount;
      branch = input.branch;
      timestamp = Time.now();
    };
    orders.add(orderId, newOrder);
    orderId;
  };

  // Get caller's orders (authenticated users only)
  public query ({ caller }) func getMyOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their orders");
    };
    let callerId = caller.toText();
    orders.values().toArray().filter(func(order) { order.userPrincipal == callerId });
  };

  // Get all orders (admin only)
  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can access all orders");
    };
    orders.values().toArray();
  };

  // Get order statistics (public query)
  public query ({ caller }) func getOrderStats() : async (Nat, Nat) {
    var totalRevenue = 0;
    for (order in orders.values()) {
      totalRevenue += order.totalAmount;
    };
    (orders.size(), totalRevenue);
  };

  // Delete order (admin only)
  public shared ({ caller }) func deleteOrder(orderId : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete orders");
    };
    switch (orders.get(orderId)) {
      case (null) { false };
      case (?_order) {
        orders.remove(orderId);
        true;
      };
    };
  };

  // Submit a contact message (public)
  public shared ({ caller }) func submitContact(input : ContactInput) : async Bool {
    let messageId = Time.now().toText();
    let newMsg = {
      id = messageId;
      name = input.name;
      email = input.email;
      message = input.message;
    };
    contactMsgs.add(messageId, newMsg);
    true;
  };

  // Subscribe to newsletter (public)
  public shared ({ caller }) func subscribeNewsletter(email : Text) : async Bool {
    if (newsletters.containsKey(email)) {
      Runtime.trap("Email already subscribed");
    };
    newsletters.add(email, true);
    true;
  };
};
