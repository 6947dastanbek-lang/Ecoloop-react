import React, { useEffect, useRef, useState } from "react";
import { Button, Container } from "@mui/material";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { Product } from "../../../lib/types/product";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { PartnerRequestInput } from "../../../lib/types/partner";
import { productDesc, productName, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import PartnerService from "../../services/PartnerService";
import { useGlobals } from "../../hooks/useGlobals";
import { useT } from "../../hooks/useT";
import "../../../css/partnership.css";

// ECOLOOP: Farm tech do'konda sotilmaydi — hamkorlik asosida, ariza orqali beriladi
const steps = ["1", "2", "3", "4"] as const;
const priceFactors = ["size", "equipment", "payment"] as const;

export default function PartnershipPage() {
  const t = useT();
  const { authMember } = useGlobals();
  const [equipment, setEquipment] = useState<Product[]>([]);
  const [phone, setPhone] = useState<string>("");
  const [sending, setSending] = useState<boolean>(false);
  const [sent, setSent] = useState<boolean>(false);
  const [input, setInput] = useState<PartnerRequestInput>({
    partnerName: authMember?.memberNick ?? "",
    partnerPhone: authMember?.memberPhone ?? "",
    partnerFarm: "",
    partnerInterest: "",
    partnerMessage: "",
  });
  const formRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    new ProductService()
      .getProducts({
        page: 1,
        limit: 20,
        order: "createdAt",
        productCategory: ProductCategory.FARM_TECH,
      })
      .then((data) => setEquipment(data))
      .catch((err) => console.log(err));
    new MemberService()
      .getStore()
      .then((data) => setPhone(data.memberPhone))
      .catch((err) => console.log(err));
  }, []);

  /** HANDLERS **/
  const goToForm = () => formRef.current?.scrollIntoView();

  const askAbout = (product: Product) => {
    setSent(false);
    setInput((prev) => ({ ...prev, partnerInterest: product.productName }));
    goToForm();
  };

  const changeHandler = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    try {
      setSending(true);
      await new PartnerService().createRequest(input);
      setSent(true);
      setInput((prev) => ({ ...prev, partnerInterest: "", partnerMessage: "" }));
    } catch (err) {
      sweetErrorHandling(err).then();
    } finally {
      setSending(false);
    }
  };

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return (
    <div className="partnership-page">
      <section className="partnership-hero">
        <Container>
          <div className="partnership-hero-inner">
            <div>
              <h1>{t("partnership.title")}</h1>
              <p>{t("partnership.lead")}</p>
              <div className="partnership-actions">
                <Button
                  variant="contained"
                  className="partnership-primary"
                  onClick={goToForm}
                >
                  {t("partnership.ask")}
                </Button>
                {phone && (
                  <a href={`tel:${phone}`} className="partnership-call">
                    <CallOutlinedIcon fontSize="small" />
                    {t("partnership.call", { phone })}
                  </a>
                )}
              </div>
            </div>
            <video
              src="/video/partnership.mp4"
              poster="/video/partnership.jpg"
              autoPlay={!reducedMotion}
              controls={reducedMotion}
              muted
              loop
              playsInline
              aria-hidden={!reducedMotion}
            />
          </div>
        </Container>
      </section>

      <Container>
        <section className="partnership-section">
          <h2 className="section_title">{t("partnership.equipTitle")}</h2>
          <p className="partnership-intro">{t("partnership.equipText")}</p>
          <div className="equipment-list">
            {equipment.map((product) => (
              <article className="equipment" key={product._id}>
                <img
                  src={`${serverApi}/${product.productImages[0]}`}
                  alt=""
                  loading="lazy"
                />
                <div>
                  <h3>{productName(product)}</h3>
                  <p>{productDesc(product)}</p>
                  <button type="button" onClick={() => askAbout(product)}>
                    {t("partnership.askAbout")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="partnership-section">
          <h2 className="section_title">{t("partnership.howTitle")}</h2>
          <ol className="partnership-steps">
            {steps.map((step) => (
              <li key={step}>
                <strong>{t(`partnership.step${step}`)}</strong>
                <p>{t(`partnership.step${step}Text`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="partnership-section partnership-price">
          <div>
            <h2 className="section_title">{t("partnership.priceTitle")}</h2>
            <p>{t("partnership.priceText")}</p>
          </div>
          <dl>
            {priceFactors.map((factor) => (
              <div key={factor}>
                <dt>{t(`partnership.${factor}`)}</dt>
                <dd>{t(`partnership.${factor}Text`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="partnership-section partnership-contact" ref={formRef}>
          <div>
            <h2 className="section_title">{t("partnership.formTitle")}</h2>
            <p>{t("partnership.formText")}</p>
            {phone && (
              <a href={`tel:${phone}`} className="partnership-phone">
                <CallOutlinedIcon />
                {phone}
              </a>
            )}
          </div>
          {sent ? (
            <div className="partnership-sent" role="status">
              <CheckCircleOutlinedIcon />
              <strong>{t("partnership.sent")}</strong>
              <p>{t("partnership.sentText")}</p>
              <button type="button" onClick={() => setSent(false)}>
                {t("partnership.sendAnother")}
              </button>
            </div>
          ) : (
            <form className="partnership-form" onSubmit={submitHandler}>
              <label>
                {t("partnership.name")}
                <input
                  name="partnerName"
                  value={input.partnerName}
                  onChange={changeHandler}
                  autoComplete="name"
                  pattern=".*\S.*"
                  maxLength={80}
                  required
                />
              </label>
              <label>
                {t("partnership.phone")}
                <input
                  name="partnerPhone"
                  type="tel"
                  value={input.partnerPhone}
                  onChange={changeHandler}
                  autoComplete="tel"
                  pattern="[0-9+\s\-]{7,30}"
                  title={t("partnership.phoneHint")}
                  maxLength={30}
                  required
                />
              </label>
              <label>
                {t("partnership.farm")}
                <input
                  name="partnerFarm"
                  value={input.partnerFarm}
                  onChange={changeHandler}
                  placeholder={t("partnership.farmPh")}
                  maxLength={200}
                />
              </label>
              <label>
                {t("partnership.interest")}
                <select
                  name="partnerInterest"
                  value={input.partnerInterest}
                  onChange={changeHandler}
                >
                  <option value="">{t("partnership.notSure")}</option>
                  {equipment.map((product) => (
                    <option key={product._id} value={product.productName}>
                      {productName(product)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="wide">
                {t("partnership.message")}
                <textarea
                  name="partnerMessage"
                  value={input.partnerMessage}
                  onChange={changeHandler}
                  placeholder={t("partnership.messagePh")}
                  maxLength={1000}
                  rows={4}
                />
              </label>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={sending}
              >
                {t("partnership.send")}
              </Button>
            </form>
          )}
        </section>
      </Container>
    </div>
  );
}
