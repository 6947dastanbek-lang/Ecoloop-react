import axios from "axios";
import { serverApi } from "../../lib/config";
import { PartnerRequestInput } from "../../lib/types/partner";

class PartnerService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async createRequest(input: PartnerRequestInput): Promise<void> {
    try {
      await axios.post(`${this.path}/partner/create`, input);
    } catch (err) {
      console.log("Error, createRequest:", err);
      throw err;
    }
  }
}

export default PartnerService;
