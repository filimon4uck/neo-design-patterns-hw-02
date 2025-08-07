import { User } from "./models/User";
import { Logger } from "./services/Logger";
import { NotificationService } from "./services/NotificationService";
import { EmailNotification } from "./services/EmailNotification";
import { SMSNotification } from "./services/SMSNotification";
import { PushNotification } from "./services/PushNotification";


const user = new User("example@email.com", "+380123456789", "device-token-abc");
const logger = new Logger()
const ns = new NotificationService()

ns.addChannel(new EmailNotification(logger))
ns.addChannel(new SMSNotification(logger))
ns.addChannel(new PushNotification(logger))

ns.send(user, "Ваш платіж оброблено успішно!");
