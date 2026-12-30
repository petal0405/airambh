import PolicyPage from '../components/PolicyPage.jsx'
import { privacy, terms, refund } from '../data/site.js'

export const Privacy = () => <PolicyPage title="Privacy Policy" sections={privacy} />
export const Terms = () => <PolicyPage title="Terms & Conditions" sections={terms} />
export const Refund = () => <PolicyPage title="Refund Policy" sections={refund} />
