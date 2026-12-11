import { Box, Button, Container, Group, Paper } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';
import { AppLink } from '@/components/AppLink';
import { PageHeader } from '@/components/PageHeader';
import { useCompareData } from './-context/ContextProvider';
import { setComparing } from './-context/actions';
import classes from './compare-data.module.css';

export const Route = createFileRoute('/compare-data/new')({
  component: NewScenario,
});

/**
 * Page for filling out a form for adding a new item to
 * the main list in the compare-data Task Flow.
 */
function NewScenario() {
  const { dispatch } = useCompareData();

  /**
   * Set comparing to true whenever this page renders.
   * Set it back to false when the component is torn down.
   */
  useEffect(() => {
    dispatch(setComparing(true));
    return () => {
      dispatch(setComparing(false));
    };
  }, [dispatch]);

  return (
    <Box>
      <PageHeader
        // CUSTOMIZE: the title that displays at the top of the page
        pageTitle="New Scenario"
        // CUSTOMIZE: the subtitle that displays underneath the title
        description="Description of this app section"
        actions={
          <Group gap="md">
            <Box>
              <AppLink to="..">
                <Button
                  variant="filled"
                  color="orange"
                  data-testid="cpd-cancel-button"
                >
                  Cancel
                </Button>
              </AppLink>
            </Box>
            <Box>
              <AppLink to="..">
                {/* CUSTOMIZE: the save button text */}
                <Button variant="filled" data-testid="cpd-save-button">
                  Save scenario
                </Button>
              </AppLink>
            </Box>
          </Group>
        }
        className={classes.pageHeader}
      />
      <Container size="xl" className={classes.container}>
        <Paper shadow="none" className={classes.formPaper}>
          {/* CUSTOMIZE: form elements */}
          Work in progress
        </Paper>
      </Container>
    </Box>
  );
}
