import {
  Box,
  Button,
  Modal,
  Select,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import classes from '../run-computation.module.css';

interface Props {
  modalOpen: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * Modal to display over the `<ComputationsList>` to fill out a form for creating
 * a new computation run.
 * Completing the form takes you to the `<DataInputs>` step.
 */
export const NewScenarioModal: React.FC<Props> = ({
  modalOpen,
  setModalOpen,
}) => {
  const handleClose = () => {
    setModalOpen(false);
  };

  /**
   * Content to render on the page for this component
   */
  return (
    <Modal
      opened={modalOpen}
      onClose={handleClose}
      centered
      size={550}
      title="New Analysis Scenario"
    >
      <Stack gap="md">
        {/* CUSTOMIZE: new item form components */}
        <Select
          id="analysis-type-select"
          label="Analysis Type"
          data={[
            { value: '10', label: 'Analysis Type 1' },
            { value: '20', label: 'Analysis Type 2' },
            { value: '30', label: 'Analysis Type 3' },
          ]}
        />
        <Select
          id="model-select"
          label="Model"
          data={[
            { value: '10', label: 'Model 1' },
            { value: '20', label: 'Model 2' },
            { value: '30', label: 'Model 3' },
          ]}
        />
        <TextInput id="name-field" label="Scenario Name" />
        <Textarea id="description-field" label="Description" rows={4} />
        <Box className={classes.modalActions}>
          <AppLink to="/run-computation/$id/data-inputs" params={{ id: 'new' }}>
            <Button variant="filled" data-testid="rnc-create-button">
              Create
            </Button>
          </AppLink>
        </Box>
      </Stack>
    </Modal>
  );
};
