import {database} from "./firebaseApp"
import {doc, setDoc} from "firebase/firestore"

export async function addProduct(product) {
    try {
        await setDoc(doc(database, "Products", product.id), product)
    } catch(exception) {
        console.log(JSON.stringify(exception))
    }
}