import { Card, CoverageOptionsCard } from "./components";
import { ResultCard } from "./components";
import { InsuranceParametersCard } from "./components";
import { CargoItemsList } from "./components";
import { useCargoExpressForm } from "./hooks";
import { FormProvider } from "react-hook-form";
import { Header } from "./components";
import { useModal } from "./hooks/useModal";
import { CustomModal } from "./components/CustomModal";

const App = () => {
  const {
    methods,
    fields,
    cargoItems,
    handleCategoryChange,
    appendCargoItem,
    removeCargoItem,
    handleRequestClick,
    premium,
  } = useCargoExpressForm();

  const { openModal, closeModal, open } = useModal();

  const handleSubmit = () => {
    handleRequestClick(openModal);
  };
  return (
    <div className="max-w-6xl px-7 mx-auto min-h-full">
      <Header />
      <section className="flex gap-6">
        <FormProvider {...methods}>
          <div className="flex flex-col flex-nowrap gap-y-4 w-full max-w-197">
            <Card
              heading="Параметры страхования"
              isNotValid={!!methods.formState.errors.insuranceSum}
            >
              <InsuranceParametersCard />
            </Card>
            <Card
              heading="Параметры груза"
              isNotValid={!!methods.formState.errors.cargoItems}
            >
              <CargoItemsList
                fields={fields}
                cargoItems={cargoItems}
                appendCargoItem={appendCargoItem}
                removeCargoItem={removeCargoItem}
                handleCategoryChange={handleCategoryChange}
              />
            </Card>
            {cargoItems.some(({ type }) => type) && (
              <Card
                heading="Программы страхования"
                isNotValid={!!methods.formState.errors.coverage}
                errorMessage={methods.formState.errors.coverage?.message}
              >
                <CoverageOptionsCard />
              </Card>
            )}
          </div>
          <div className="w-81 shrink-0 gap-x-0 gap-y-4">
            <ResultCard onSubmit={handleSubmit} premium={premium} />
          </div>
        </FormProvider>
      </section>
      <CustomModal open={open} handleClose={closeModal} />
    </div>
  );
};

export default App;
